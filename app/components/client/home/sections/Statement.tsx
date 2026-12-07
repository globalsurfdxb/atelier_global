"use client";

import { Fragment, useEffect, useRef } from "react";
import { sketchASvg, sketchBSvg } from "../../art/sketches";
import type { StatementData } from "../types";
import "@/app/styles/statement.css";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Who we are: elevation sketches draw themselves behind the statement as you
 * scroll, while the statement resolves word by word out of a blur.
 * Slides up over the receding hero.
 */
export default function Statement({ data }: { data: StatementData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const txtRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const lt = sectionRef.current!;
    const skS = stageRef.current!;
    const skT = txtRef.current!;
    const words = [...headRef.current!.querySelectorAll<HTMLSpanElement>(".w")];
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const r = lt.getBoundingClientRect(),
        vh = innerHeight;
      if (r.top > vh || r.bottom < 0) return;
      const q = clamp((vh * 0.6 - r.top) / (r.height - vh * 0.4), 0, 1);
      skS.style.setProperty("--d", String(clamp(q / 0.8, 0, 1)));
      const g = clamp((vh - r.top) / (r.height + vh), 0, 1);
      skS.style.setProperty("--pa", 40 - g * 80 + "px");
      skS.style.setProperty("--pb", g * 70 - 35 + "px");
      const n = words.length;
      words.forEach((w, i) => w.style.setProperty("--t", String(ease(clamp((q - 0.05 - (i / n) * 0.55) / 0.1, 0, 1)))));
      skT.style.setProperty("--t1", String(ease(clamp((q - 0.7) / 0.1, 0, 1))));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const label = data.text.map((s) => s.t).join("");

  return (
    <section id="studio" ref={sectionRef} aria-label="Who we are">
      <span id="people" />
      <div className="sk-stage" ref={stageRef}>
        <div className="sk a" aria-hidden="true">
          <svg className="skv" viewBox="0 0 1692 1020" dangerouslySetInnerHTML={{ __html: sketchASvg }} />
        </div>
        <div className="sk b" aria-hidden="true">
          <svg className="skv" viewBox="180 260 2140 900" dangerouslySetInnerHTML={{ __html: sketchBSvg }} />
        </div>
        <div className="sk-fade" />
        <div className="sk-txt" ref={txtRef}>
          <h2 className="disp sk-h" ref={headRef} aria-label={label}>
            {data.text.map((seg, si) =>
              seg.t
                .split(/(\s+)/)
                .filter(Boolean)
                .map((part, pi) =>
                  /^\s+$/.test(part) ? (
                    <Fragment key={`${si}-${pi}`}> </Fragment>
                  ) : (
                    <span key={`${si}-${pi}`} className={seg.accent ? "w acc" : "w"} aria-hidden="true">
                      {part}
                    </span>
                  ),
                ),
            )}
          </h2>
          <a className="lnk" href={data.cta.href}>
            {data.cta.text}
          </a>
        </div>
      </div>
    </section>
  );
}
