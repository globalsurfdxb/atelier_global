
export type BlurMode = "on" | "off" | "out" | "hide";

export type BlurChar = { ch: string; du: string; dl: string };
export type BlurWord = { chars: BlurChar[] };

const cache = new Map<string, BlurWord[]>();

function build(text: string, duration: string, delay: (index: number) => string) {
  const words = text.split(" ");
  const out: BlurWord[] = [];
  let k = 0;
  for (let w = 0; w < words.length; w++) {
    const chars: BlurChar[] = [];
    for (let j = 0; j < words[w].length; j++) {
      chars.push({ ch: words[w].charAt(j), du: duration, dl: delay(k) });
      k++;
    }
    if (w < words.length - 1) {
      chars.push({ ch: " ", du: duration, dl: delay(k) });
      k++;
    }
    out.push({ chars });
  }
  return out;
}

export function blurSplit(text: string, mode: BlurMode, fast = false) {
  const dir = mode === "out" ? "out" : "in";
  const key = `${fast ? "f" : "s"}|${dir}|${text}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const stagger = fast ? 0.03 / 2.5 : 0.03 / 1.5;
  const duration = fast ? "0.45s" : "0.60s";
  const total = text.length;
  const words = build(text, duration, (i) => {
    const n = dir === "out" ? total - 1 - i : i;
    return `${(n * stagger).toFixed(3)}s`;
  });
  cache.set(key, words);
  return words;
}

export function blurSwapOut(length: number) {
  const st = Math.min(0.012, 0.18 / Math.max(1, length - 1));
  return { st, du: 0.32, total: 0.32 + st * Math.max(0, length - 1) };
}

export function blurSwap(text: string, dir: "in" | "out", lead: number) {
  const key = `w|${dir}|${lead.toFixed(3)}|${text}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const total = text.length;
  const o = blurSwapOut(total);
  const st = dir === "out" ? o.st : 0.03 / 1.5;
  const duration = dir === "out" ? `${o.du.toFixed(2)}s` : "0.60s";
  const words = build(text, duration, (i) =>
    `${(dir === "out" ? (total - 1 - i) * st : lead + i * st).toFixed(3)}s`,
  );
  cache.set(key, words);
  return words;
}
