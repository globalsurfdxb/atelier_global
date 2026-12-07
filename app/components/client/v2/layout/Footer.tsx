"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/app/hooks/useInView";
import SplitText from "@/app/components/client/animations/SplitText";
import SectionLabel from "@/app/components/client/common/SectionLabel";
import { footerData } from "./data";

type Line = { x1: number; y1: number; x2: number; y2: number; delay: number };

/** Border ticks of the drawing sheet: five across the top/bottom, three down each side. */
function sheetTicks(w: number, h: number): Line[] {
  const ticks: Line[] = [];
  for (let i = 1; i < 6; i++) {
    const x = (i * w) / 6,
      delay = 0.6 + i * 0.05;
    ticks.push({ x1: x, y1: 0, x2: x, y2: 10, delay }, { x1: x, y1: h - 10, x2: x, y2: h, delay });
  }
  for (let i = 1; i < 4; i++) {
    const y = (i * h) / 4;
    ticks.push({ x1: 0, y1: y, x2: 10, y2: y, delay: 0.7 }, { x1: w - 10, y1: y, x2: w, y2: y, delay: 0.7 });
  }
  return ticks;
}

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 flex-none fill-none stroke-current stroke-[1.6] opacity-80">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1" className="fill-current stroke-none" />
  </svg>
);

/** Stroke that draws itself (dash offset → 0) when the footer comes into view. */
const DRAW = "fill-none stroke-white/45 [stroke-dasharray:var(--L)] transition-[stroke-dashoffset] duration-1600 ease-in-out-quart";

/**
 * Footer as a compact drawing sheet: the frame and border ticks draw in, then
 * the title-block cells rise into place.
 */
export default function Footer() {
  const [footRef, inView] = useInView<HTMLElement>(0.3);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const sheet = sheetRef.current!;
    const ro = new ResizeObserver(() => setSize({ w: sheet.clientWidth, h: sheet.clientHeight }));
    ro.observe(sheet);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;

  return (
    <footer id="contact" ref={footRef} className="relative bg-night p-5 text-white">
      <div ref={sheetRef} className="relative overflow-hidden px-[clamp(24px,3vw,44px)] pt-[clamp(36px,5vh,56px)] pb-[18px]">
        {/* Sheet frame */}
        {w > 0 && (
          <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
            <rect
              x="0.5"
              y="0.5"
              width={w - 1}
              height={h - 1}
              style={{ "--L": 2 * (w + h), strokeDashoffset: inView ? 0 : 2 * (w + h) } as React.CSSProperties}
              className={DRAW}
            />
            {sheetTicks(w, h).map((t, i) => {
              const L = Math.hypot(t.x2 - t.x1, t.y2 - t.y1) + 2;
              return (
                <line
                  key={i}
                  {...t}
                  style={{ "--L": L, strokeDashoffset: inView ? 0 : L, transitionDelay: `${t.delay}s` } as React.CSSProperties}
                  className={DRAW}
                />
              );
            })}
          </svg>
        )}

        {/* Heading + CTA */}
        <div className="relative z-1">
          <SectionLabel title={footerData.tag} className="text-terra-light" />
          <div className="mt-3.5 flex flex-col items-start gap-[clamp(24px,2.6vw,40px)] lg:flex-row lg:items-center">
            <SplitText text={footerData.title} inView={inView} className="font-display text-68 leading-[1.02]" />
            <a
              href={footerData.cta.href}
              className={cn(
                "caps inline-flex size-[120px] flex-none flex-col items-center justify-center rounded-full bg-terra text-center leading-[1.5] hover:bg-terra-dark",
                "[transition:opacity_.6s_1s,scale_.8s_var(--ease-smooth)_1s,background-color_.3s]",
                inView ? "scale-100 opacity-100" : "scale-80 opacity-0",
              )}
            >
              {footerData.cta.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </a>
          </div>
        </div>

        {/* Title block */}
        <div className="relative z-1 mt-[clamp(28px,4vh,44px)] grid grid-cols-2 border border-white/40 bg-night/85 text-[13px] lg:grid-cols-4">
          {footerData.cells.map((cell, d) => (
            <div
              key={cell.title}
              style={{ transitionDelay: `${1 + d * 0.08}s` }}
              className={cn(
                "border-b border-white/20 px-[22px] py-[18px] transition-[opacity,translate] duration-800 ease-smooth odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0",
                inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
            >
              <div className="mb-2 text-[10px] tracking-[0.2em] text-stone uppercase">{cell.title}</div>
              <div className="leading-[1.6]">
                {cell.kind === "text" && cell.lines.map((line) => <p key={line}>{line}</p>)}
                {cell.kind === "links" &&
                  cell.links.map((link) => (
                    <a key={link.href} href={link.href} className="block hover:text-terra-light">
                      {link.label}
                    </a>
                  ))}
                {cell.kind === "social" &&
                  cell.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-label={link.ariaLabel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-[1.6em] items-center gap-2.5 hover:text-terra-light"
                    >
                      <InstagramIcon />
                      {link.label}
                    </a>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-1 mt-4 text-[11px] tracking-[0.12em] text-taupe">{footerData.legal}</div>
      </div>
    </footer>
  );
}
