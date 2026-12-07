// Splits the chat's knowledge file into passages and ranks them for a question.
// Ranking fuses two signals: BM25 keyword scores and embedding similarity (when available),
// combined with reciprocal rank fusion.

export interface Passage {
  id: number;
  title: string;
  text: string;
}

const MAX_CHARS = 1100; // keeps each passage well under the embedding model's 512-token window

/** One passage per heading; long sections are split at line breaks. Each passage carries its section path. */
export function toPassages(markdown: string): Passage[] {
  const clean = markdown.replace(/<!--[\s\S]*?-->/g, "");
  const passages: Passage[] = [];
  const path: string[] = [];
  let body: string[] = [];

  const flush = () => {
    const title = path.slice(1).filter(Boolean).join(" › ") || path[0] || "";
    let buf = "";
    const push = () => {
      if (buf.trim()) passages.push({ id: passages.length, title, text: buf.trim() });
      buf = "";
    };
    for (const line of body) {
      if (buf.length + line.length > MAX_CHARS) push();
      buf += (buf ? "\n" : "") + line.slice(0, MAX_CHARS);
    }
    push();
    body = [];
  };

  for (const line of clean.split("\n")) {
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      flush();
      const level = h[1].length;
      path.length = Math.max(level - 1, 0);
      path[level - 1] = h[2].trim();
      continue;
    }
    if (line.trim()) body.push(line);
  }
  flush();
  return passages;
}

const STOP = new Set(
  "a an and are as at be by did does do for from has have he his him how i in is it its of on or that the this to was were what when where which who why with you your about alexis sanchez know knows tell me much many can could would should any ever worked work".split(
    " ",
  ),
);

export function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9.+#]+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

export class BM25 {
  private docs: Map<string, number>[];
  private lengths: number[];
  private avg: number;
  private df = new Map<string, number>();

  constructor(passages: Passage[]) {
    this.docs = passages.map((p) => {
      const tf = new Map<string, number>();
      for (const t of tokens(`${p.title} ${p.title} ${p.text}`)) tf.set(t, (tf.get(t) ?? 0) + 1);
      for (const t of tf.keys()) this.df.set(t, (this.df.get(t) ?? 0) + 1);
      return tf;
    });
    this.lengths = this.docs.map((d) => [...d.values()].reduce((a, b) => a + b, 0));
    this.avg = this.lengths.reduce((a, b) => a + b, 0) / Math.max(this.lengths.length, 1);
  }

  scores(query: string, k1 = 1.2, b = 0.75): number[] {
    const q = tokens(query);
    const n = this.docs.length;
    return this.docs.map((tf, i) => {
      let s = 0;
      for (const t of q) {
        const f = tf.get(t);
        if (!f) continue;
        const df = this.df.get(t) ?? 0;
        const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5));
        s += (idf * f * (k1 + 1)) / (f + k1 * (1 - b + (b * this.lengths[i]) / this.avg));
      }
      return s;
    });
  }
}

export function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na * nb) || 1);
}

/** Reciprocal rank fusion of several score lists. Returns passage indexes, best first. */
export function fuse(lists: number[][], k = 60): number[] {
  const total = new Map<number, number>();
  for (const scores of lists) {
    scores
      .map((s, i) => [s, i] as const)
      .filter(([s]) => s > 0)
      .sort((x, y) => y[0] - x[0])
      .forEach(([, i], rank) => total.set(i, (total.get(i) ?? 0) + 1 / (k + rank + 1)));
  }
  return [...total.entries()].sort((x, y) => y[1] - x[1]).map(([i]) => i);
}
