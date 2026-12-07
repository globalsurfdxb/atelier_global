"use client";

import { Fragment, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { clamp, ease } from "@/lib/animation";
import { sketchA, sketchB } from "../../art/sketches";
import UnderlineLink from "@/app/components/client/common/UnderlineLink";
import SketchDrawing from "../statement/SketchDrawing";
import type { StatementData } from "../types";

/** Per-word reveal driven by `--t` (0 → 1): fades up out of a blur. */
const WORD = "inline-block opacity-[var(--t,0)] blur-[calc((1_-_var(--t,0))*6px)] translate-y-[calc((1_-_var(--t,0))*14px)]";

/**
 * Who we are: elevation sketches draw themselves behind the statement as you
 * scroll, while the statement resolves word by word. Slides up over the
 * receding hero.
 */
export default function Statement({ data }: { data: StatementData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const stage = stageRef.current!;
    const cta = ctaRef.current!;
    const words = [...headingRef.current!.querySelectorAll<HTMLSpanElement>("[data-word]")];
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const r = section.getBoundingClientRect(),
        vh = innerHeight;
      if (r.top > vh || r.bottom < 0) return;
      const q = clamp((vh * 0.6 - r.top) / (r.height - vh * 0.4), 0, 1);
      const g = clamp((vh - r.top) / (r.height + vh), 0, 1);
      stage.style.setProperty("--d", String(clamp(q / 0.8, 0, 1)));
      stage.style.setProperty("--pa", 40 - g * 80 + "px");
      stage.style.setProperty("--pb", g * 70 - 35 + "px");
      words.forEach((w, i) =>
        w.style.setProperty("--t", String(ease(clamp((q - 0.05 - (i / words.length) * 0.55) / 0.1, 0, 1)))),
      );
      cta.style.opacity = String(ease(clamp((q - 0.7) / 0.1, 0, 1)));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="studio"
      ref={sectionRef}
      aria-label="Who we are"
      className="relative z-5 -mt-[100vh] h-[150vh] bg-paper shadow-[0_-30px_60px_rgba(0,0,0,.18)]"
    >
      <span id="people" className="absolute top-0" />
      <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden bg-paper">
        <div className="pointer-events-none absolute bottom-[2vh] left-[2vw] w-[34vw] translate-y-(--pa) opacity-38">
          <SketchDrawing sketch={sketchA} />
        </div>
        <div className="pointer-events-none absolute top-[12vh] right-[2vw] w-[26vw] translate-y-(--pb) opacity-32">
          <SketchDrawing sketch={sketchB} />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_34%_at_50%_50%,var(--paper)_45%,rgba(250,249,246,0)_100%)]" />

        <div className="absolute top-1/2 left-1/2 z-2 w-[min(980px,80vw)] -translate-1/2 text-center">
          <h2
            ref={headingRef}
            aria-label={data.text.map((s) => s.t).join("")}
            className="font-display text-42 leading-[1.4] text-ink"
          >
            {data.text.map((part, si) =>
              part.t
                .split(/(\s+)/)
                .filter(Boolean)
                .map((word, wi) =>
                  /^\s+$/.test(word) ? (
                    <Fragment key={`${si}-${wi}`}> </Fragment>
                  ) : (
                    <span key={`${si}-${wi}`} data-word aria-hidden="true" className={cn(WORD, part.accent && "text-terra")}>
                      {word}
                    </span>
                  ),
                ),
            )}
          </h2>
          <div ref={ctaRef} className="mt-[30px] opacity-0">
            <UnderlineLink href={data.cta.href}>{data.cta.text}</UnderlineLink>
          </div>
        </div>
      </div>
    </section>
  );
}
