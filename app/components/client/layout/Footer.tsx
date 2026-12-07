"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { footerData } from "./data";
import "@/app/styles/footer.css";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1" className="d" />
  </svg>
);

/** Splits a heading into words and letters for the `.sp` letter-rise reveal. */
function SplitText({ text }: { text: string }) {
  let k = 0;
  return text.split(" ").map((word, wi, all) => (
    <span key={wi}>
      <span className="w" aria-hidden="true">
        {[...word].map((ch) => {
          const i = k++;
          return (
            <span className="c" key={i}>
              <i style={{ "--k": i } as CSSProperties}>{ch}</i>
            </span>
          );
        })}
      </span>
      {wi < all.length - 1 && " "}
    </span>
  ));
}

/**
 * Footer as a compact drawing sheet: the frame and border ticks draw in, then
 * the title-block cells rise into place.
 */
export default function Footer() {
  const footRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<SVGSVGElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const sheet = sheetRef.current!;
    const sfr = frameRef.current!;
    const ns = "http://www.w3.org/2000/svg";

    const buildSheet = () => {
      const w = sheet.clientWidth,
        h = sheet.clientHeight;
      sfr.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const nodes: SVGElement[] = [];
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", "0.5");
      rect.setAttribute("y", "0.5");
      rect.setAttribute("width", String(w - 1));
      rect.setAttribute("height", String(h - 1));
      rect.style.setProperty("--L", String(2 * (w + h)));
      nodes.push(rect);
      const L = (x1: number, y1: number, x2: number, y2: number, d = 0) => {
        const ln = document.createElementNS(ns, "line");
        ln.setAttribute("x1", String(x1));
        ln.setAttribute("y1", String(y1));
        ln.setAttribute("x2", String(x2));
        ln.setAttribute("y2", String(y2));
        ln.style.setProperty("--L", String(Math.hypot(x2 - x1, y2 - y1) + 2));
        ln.style.transitionDelay = `${d}s`;
        nodes.push(ln);
      };
      // Sheet border ticks
      for (let i = 1; i < 6; i++) {
        L((i * w) / 6, 0, (i * w) / 6, 10, 0.6 + i * 0.05);
        L((i * w) / 6, h - 10, (i * w) / 6, h, 0.6 + i * 0.05);
      }
      for (let i = 1; i < 4; i++) {
        L(0, (i * h) / 4, 10, (i * h) / 4, 0.7);
        L(w - 10, (i * h) / 4, w, (i * h) / 4, 0.7);
      }
      sfr.replaceChildren(...nodes);
    };
    buildSheet();
    window.addEventListener("resize", buildSheet);

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.3 },
    );
    io.observe(footRef.current!);
    io.observe(headRef.current!);

    return () => {
      window.removeEventListener("resize", buildSheet);
      io.disconnect();
    };
  }, []);

  return (
    <footer id="contact" ref={footRef}>
      <div className="sheet" ref={sheetRef}>
        <svg className="frame" ref={frameRef} aria-hidden="true" />
        <div className="sh-head">
          <div>
            <div className="k" style={{ color: "var(--terra-l)" }}>
              {footerData.tag}
            </div>
            <div className="sh-row">
              <h2 className="disp sp" ref={headRef} aria-label={footerData.title}>
                <SplitText text={footerData.title} />
              </h2>
              <a className="sh-cta" href={footerData.cta.href}>
                {footerData.cta.lines[0]}
                <br />
                {footerData.cta.lines[1]}
              </a>
            </div>
          </div>
        </div>
        <div className="tb">
          {footerData.cells.map((cell, d) => (
            <div className="cell" key={cell.title} style={{ "--d": d } as CSSProperties}>
              <div className="h">{cell.title}</div>
              {cell.kind === "text" && (
                <div className="v">
                  {cell.lines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </div>
              )}
              {cell.kind === "links" && (
                <div className="v">
                  {cell.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
              {cell.kind === "social" && (
                <div className="v soc">
                  {cell.links.map((l) => (
                    <a key={l.href} href={l.href} aria-label={l.ariaLabel} target="_blank" rel="noopener noreferrer">
                      <InstagramIcon />
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="sh-legal">
          <span>{footerData.legal}</span>
        </div>
      </div>
    </footer>
  );
}
