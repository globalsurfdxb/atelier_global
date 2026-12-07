"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, sleep } from "@/lib/animation";
import { setIntroDone } from "@/lib/introState";
import { markClips, markLeft, markRight, wordmarkGlyphs } from "../art/logo";
import { useLenis } from "@/app/components/client/layout/LenisProvider";

/** Animation steps: blocks fly in → they lock (thud) → wordmark rises → logo moves to header. */
const Step = {
  Idle: 0,
  In: 1,
  Locked: 2,
  Word: 3,
  Leave: 4,
} as const;
type Step = (typeof Step)[keyof typeof Step];

/** The four blocks of the mark, where each flies in from, and its delay. */
const PIECES = [
  { shape: markLeft, clip: "prism", from: "translate(-3600px,900px) rotate(-14deg)", delay: 0 },
  { shape: markLeft, clip: "cube", from: "translate(400px,-3000px) rotate(16deg)", delay: 0.12 },
  { shape: markRight, clip: "bar", from: "translate(3800px,-1400px) rotate(14deg)", delay: 0.24 },
  { shape: markRight, clip: "block", from: "translate(2200px,3000px) rotate(-16deg)", delay: 0.36 },
] as const;

const SLATS = Array.from({ length: 12 }, (_, k) => k);

/** Glyph index within its row (ATELIER / IMAD SYED), which staggers the rise. */
const GLYPHS = wordmarkGlyphs.map((g, i) => ({
  ...g,
  index: g.accent ? i - wordmarkGlyphs.findIndex((x) => x.accent) : i,
}));

/**
 * Logo intro (≈3 s). Ends by moving the logo into the header slot (#brand),
 * revealing the header (#hdr) and marking the intro as done.
 */
export default function IntroLoader() {
  const [step, setStep] = useState<Step>(Step.Idle);
  const [done, setDone] = useState(false);
  const [spread, setSpread] = useState<number[]>([]);
  const logoRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<SVGSVGElement>(null);
  const accentRefs = useRef<SVGPathElement[]>([]);
  const { lock, unlock } = useLenis();

  useEffect(() => {
    let cancelled = false;
    const wait = async (ms: number) => {
      await sleep(ms);
      if (cancelled) throw new Error("cancelled");
    };

    async function run() {
      lock();
      // IMAD SYED letters start spread out and close up as they rise.
      const boxes = accentRefs.current.map((p) => p.getBBox());
      if (boxes.length) {
        const last = boxes[boxes.length - 1];
        const cx = (boxes[0].x + last.x + last.width) / 2;
        setSpread(boxes.map((b) => (b.x + b.width / 2 - cx) * 0.5));
      }

      if (prefersReducedMotion()) setStep(Step.Word);
      else {
        await wait(100);
        setStep(Step.In);
        await wait(1150);
        setStep(Step.Locked);
        await wait(80);
        setStep(Step.Word);
        await wait(750);
      }

      // Shrink the logo into the header's logo slot.
      const hdr = document.getElementById("hdr");
      const brand = document.getElementById("brand");
      const logo = logoRef.current!;
      if (hdr) {
        delete hdr.dataset.pre;
        hdr.style.opacity = "0";
      }
      if (brand && markRef.current) {
        const a = logo.getBoundingClientRect();
        const b = brand.getBoundingClientRect();
        const s = b.height / markRef.current.getBoundingClientRect().height;
        logo.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${s})`;
      }
      setStep(Step.Leave);
      await wait(700);
      if (hdr) {
        hdr.style.transition = "opacity .3s";
        hdr.style.opacity = "1";
      }
      await wait(200);
      setDone(true);
      unlock();
      setIntroDone();
    }

    run().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [lock, unlock]);

  if (done) return null;

  const piecesIn = step >= Step.In;
  const wordIn = step >= Step.Word;
  const leaving = step === Step.Leave;

  return (
    <div id="loader" className="fixed inset-0 z-100 flex items-center justify-center">
      {/* Paper slats that lift away in sequence */}
      <div className="absolute inset-0 flex">
        {SLATS.map((k) => (
          <i
            key={k}
            style={{ transitionDelay: `${k * 40}ms` }}
            className={cn(
              "-mr-px flex-1 origin-top bg-paper transition-transform duration-800 ease-in-out-quart",
              leaving && "scale-y-0",
            )}
          />
        ))}
      </div>

      <div
        ref={logoRef}
        className="relative z-2 flex origin-top-left items-center gap-[clamp(20px,2.6vw,36px)] transition-transform duration-700 ease-snap will-change-transform"
      >
        <svg
          ref={markRef}
          viewBox="0 0 930 1090"
          aria-hidden="true"
          className={cn("h-[clamp(110px,18vh,170px)] w-auto overflow-visible", step === Step.Locked && "animate-thud")}
        >
          <defs>
            {Object.entries(markClips).map(([id, d]) => (
              <clipPath key={id} id={`intro-${id}`}>
                <path d={d} clipRule="evenodd" />
              </clipPath>
            ))}
          </defs>
          {PIECES.map((p) => (
            <g
              key={p.clip}
              style={{
                transform: piecesIn ? "none" : p.from,
                transitionDelay: `${p.delay}s`,
              }}
              className={cn(
                "[transition:transform_.8s_var(--ease-fly),opacity_.15s_linear]",
                piecesIn ? "opacity-100" : "opacity-0",
              )}
            >
              <g clipPath={`url(#intro-${p.clip})`}>
                <path className="fill-grey" fillRule="evenodd" d={p.shape.join(" ")} />
                {p.shape.map((d) => (
                  <path key={d} d={d} className="fill-none stroke-grey stroke-6 [stroke-linejoin:round]" />
                ))}
              </g>
            </g>
          ))}
        </svg>

        <svg viewBox="-20 -20 4591 974" aria-label="Atelier Imad Syed" className="h-[clamp(46px,7.6vh,72px)] w-auto overflow-visible">
          {GLYPHS.map((g, i) => {
            const dx = g.accent ? (spread[g.index] ?? 0) : 0;
            return (
              <path
                key={i}
                ref={(el) => {
                  if (el && g.accent) accentRefs.current[g.index] = el;
                }}
                d={g.d}
                fillRule="evenodd"
                style={{
                  transform: wordIn ? "none" : `translateX(${dx}px) translateY(260px)`,
                  transitionDelay: `${g.index * 35 + (g.accent ? 180 : 0)}ms`,
                }}
                className={cn(
                  "[transition:transform_.7s_var(--ease-rise),opacity_.4s_ease]",
                  g.accent ? "fill-terra" : "fill-grey",
                  wordIn ? "opacity-100" : "opacity-0",
                )}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}
