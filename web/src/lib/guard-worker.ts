// Runs Meta's Llama Prompt Guard 2 (22M) in a Web Worker with Transformers.js on the CPU (WebAssembly).
// The classifier scores each question for prompt injection and jailbreak attempts before the chat model sees it.
import { AutoModelForSequenceClassification, AutoTokenizer, env } from "@huggingface/transformers";
// The ONNX Runtime files ship with the site, so the classifier adds no third download origin.
import ortWasm from "onnxruntime-web/ort-wasm-simd-threaded.wasm?url";
import ortMjs from "onnxruntime-web/ort-wasm-simd-threaded.mjs?url";

// Meta's own repository is gated (it needs a Hugging Face sign-in), so the browser loads a public ONNX export of the
// same weights, pinned to one revision so the files can't change under the site.
const REPO = "gravitee-io/Llama-Prompt-Guard-2-22M-onnx";
const REVISION = "da68d0f6023c7aeaf6b256eec549de295d5e8740";

env.allowLocalModels = false;
env.backends.onnx.wasm!.wasmPaths = { wasm: new URL(ortWasm, self.location.href).href, mjs: new URL(ortMjs, self.location.href).href };
// GitHub Pages can't send the headers that WebAssembly threads need, so one thread it is.
env.backends.onnx.wasm!.numThreads = 1;

type Request = { id: number; type: "load" } | { id: number; type: "score"; text: string };

let ready: Promise<{ tokenizer: Awaited<ReturnType<typeof AutoTokenizer.from_pretrained>>; model: Awaited<ReturnType<typeof AutoModelForSequenceClassification.from_pretrained>> }> | null = null;

function load(id: number) {
  ready ??= (async () => {
    const progress_callback = (p: { status: string; file?: string; loaded?: number; total?: number }) => {
      if (p.status === "progress" && p.total) self.postMessage({ id, type: "progress", file: p.file, loaded: p.loaded, total: p.total });
    };
    const options = { revision: REVISION, progress_callback };
    const tokenizer = await AutoTokenizer.from_pretrained(REPO, options);
    // The repository keeps its 8-bit model at the root as model.quant.onnx (about 73 MB), not in onnx/.
    const model = await AutoModelForSequenceClassification.from_pretrained(REPO, {
      ...options,
      subfolder: "",
      model_file_name: "model.quant",
      dtype: "fp32",
      device: "wasm",
    });
    return { tokenizer, model };
  })();
  return ready;
}

self.onmessage = async (msg: MessageEvent<Request>) => {
  const req = msg.data;
  try {
    const { tokenizer, model } = await load(req.id);
    if (req.type === "load") {
      self.postMessage({ id: req.id, type: "ready" });
      return;
    }
    const inputs = tokenizer(req.text, { truncation: true, max_length: 512 });
    const { logits } = await model(inputs);
    // Two classes: 0 = benign, 1 = malicious (injection or jailbreak). Softmax gives the malicious probability.
    const [benign, malicious] = Array.from(logits.data as Float32Array);
    const top = Math.max(benign, malicious);
    const score = Math.exp(malicious - top) / (Math.exp(benign - top) + Math.exp(malicious - top));
    self.postMessage({ id: req.id, type: "score", score });
  } catch (err) {
    self.postMessage({ id: req.id, type: "error", message: String(err) });
  }
};
