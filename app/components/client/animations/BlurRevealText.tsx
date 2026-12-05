import type { BlurMode, BlurWord } from "./blurReveal";

interface BlurRevealTextProps {
  text: string;
  words: BlurWord[];
  mode: BlurMode;
}

const charClass: Record<BlurMode, string> = {
  off: "",
  on: "animate-blur-in motion-reduce:animate-none motion-reduce:opacity-100",
  out: "animate-blur-out motion-reduce:animate-none",
  hide: "animate-blur-out motion-reduce:animate-none",
};

export default function BlurRevealText({ text, words, mode }: BlurRevealTextProps) {
  return (
    <>
      <span className="sr-only">{text}</span>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {word.chars.map((c, ci) => (
            <span
              key={ci}
              className={`inline-block opacity-0 ${charClass[mode]}`}
              style={{
                animationDuration: c.du,
                animationDelay: mode === "hide" ? "0s" : c.dl,
              }}
            >
              {c.ch}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}
