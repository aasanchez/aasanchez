// Main-thread client for the Prompt Guard worker (guard-worker.ts).

/** Malicious probability at or above which a question is refused. Meta's model card uses 0.5. */
export const GUARD_THRESHOLD = 0.5;

type Progress = { loaded: number; total: number };
type Reply =
  | { id: number; type: "progress"; file?: string; loaded: number; total: number }
  | { id: number; type: "ready" }
  | { id: number; type: "score"; score: number }
  | { id: number; type: "error"; message: string };

export class PromptGuard {
  private worker: Worker | null = null;
  private broken: Error | null = null;
  private next = 0;
  private waiting = new Map<
    number,
    { resolve: (r: Reply) => void; reject: (e: Error) => void; onProgress?: (p: Progress) => void }
  >();
  private files = new Map<string, Progress>();

  private call(msg: { type: "load" } | { type: "score"; text: string }, onProgress?: (p: Progress) => void) {
    if (this.broken) return Promise.reject(this.broken);
    this.worker ??= this.spawn();
    const id = this.next++;
    return new Promise<Reply>((resolve, reject) => {
      this.waiting.set(id, { resolve, reject, onProgress });
      this.worker!.postMessage({ id, ...msg });
    });
  }

  private spawn() {
    const worker = new Worker(new URL("./guard-worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (e: MessageEvent<Reply>) => {
      const r = e.data;
      const job = this.waiting.get(r.id);
      if (!job) return;
      if (r.type === "progress") {
        // Several files download at once; report the sum.
        this.files.set(r.file ?? "", { loaded: r.loaded, total: r.total });
        let loaded = 0;
        let total = 0;
        for (const f of this.files.values()) {
          loaded += f.loaded;
          total += f.total;
        }
        job.onProgress?.({ loaded, total });
        return;
      }
      this.waiting.delete(r.id);
      job.resolve(r);
    };
    // A worker that fails to load (or crashes) fires "error", not a message: fail every pending call,
    // so the chat falls back to its other checks instead of waiting forever.
    const fail = (e: Event) => {
      this.broken = new Error(e instanceof ErrorEvent && e.message ? e.message : "Prompt Guard worker failed");
      for (const job of this.waiting.values()) job.reject(this.broken);
      this.waiting.clear();
      worker.terminate();
    };
    worker.onerror = fail;
    worker.onmessageerror = fail;
    return worker;
  }

  /** Downloads and starts the classifier. Rejects if it can't load. */
  async load(onProgress?: (p: Progress) => void): Promise<void> {
    const r = await this.call({ type: "load" }, onProgress);
    if (r.type === "error") throw new Error(r.message);
  }

  /** Probability (0 to 1) that the text is a prompt injection or jailbreak attempt. */
  async score(text: string): Promise<number> {
    const r = await this.call({ type: "score", text });
    if (r.type !== "score") throw new Error(r.type === "error" ? r.message : "No score");
    return r.score;
  }
}
