"use client";

import { useEffect, useRef } from "react";
import { introMarkPath, introRowOneLetters, introRowTwoLetters } from "./introLogoPaths";
import { onIntroReplay, setIntroActive } from "@/app/hooks/useIntroComplete";
import { useLenis } from "../layout/LenisProvider";
import { prefersReducedMotion } from "@/lib/motion";

type Piece = { el: HTMLElement; dx: number; dy: number; r: number; s: number; t0: number; on?: number };
type Box = { x: number; y: number; w: number };

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutQuart = (v: number) => 1 - Math.pow(1 - v, 4);
const easeInOutCubic = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

const isRealViewport = () => {
  const h = window.innerHeight;
  const w = window.innerWidth;
  return h > 240 && w > 320 && h <= 1600;
};

const markPieces = [
  {
    clipPath: "polygon(-1.961% -1.724%, 14.118% -1.724%, 40.392% 25.172%, 41.176% 26.207%, 41.176% 101.724%, -1.961% 101.724%)",
    origin: "20.196% 50%",
  },
  {
    clipPath: "polygon(14.118% -1.724%, 66.667% -1.724%, 66.667% 21.724%, 49.412% 37.241%, 41.176% 37.241%, 41.176% 26.207%, 40.392% 25.172%)",
    origin: "47.843% 17.241%",
  },
  {
    clipPath: "polygon(66.667% -1.724%, 103.922% -1.724%, 103.922% 33.276%, 60.784% 69.828%, 54.902% 69.828%, 54.902% 32.241%, 66.667% 21.724%)",
    origin: "75.882% 37.931%",
  },
  {
    clipPath: "polygon(41.176% 37.241%, 49.412% 37.241%, 54.902% 32.241%, 54.902% 69.828%, 60.784% 69.828%, 103.922% 33.276%, 103.922% 101.724%, 41.176% 101.724%)",
    origin: "66.078% 78.448%",
  },
];

export default function IntroAnimation() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const { lock, unlock } = useLenis();

  useEffect(() => {
    const ov = overlayRef.current;
    const bg = bgRef.current;
    const wrap = wrapRef.current;
    if (!ov || !bg || !wrap) return;

    let raf: number | null = null;
    let safety: ReturnType<typeof setTimeout> | null = null;
    let locked = false;
    let prevOverflow = "";
    let active = false;
    let pieces: Piece[] = [];
    let solid: HTMLElement | null = null;
    let hair: HTMLElement | null = null;
    let lettersOne: SVGPathElement[] = [];
    let lettersTwo: SVGPathElement[] = [];
    let from: Box | null = null;
    let to: Box | null = null;
    let clock = 0;
    let last: number | null = null;
    let onVisible: (() => void) | null = null;

    const stop = (hide: boolean) => {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      if (safety) clearTimeout(safety);
      safety = null;
      if (locked) {
        document.documentElement.style.overflow = prevOverflow;
        unlock();
        locked = false;
      }
      active = false;
      setIntroActive(false);
      if (hide) ov.style.display = "none";
    };

    const frameAt = (t: number) => {
      // 1. prisms fly in
      const assembled = t >= 1.42;
      pieces.forEach((p) => {
        if (assembled) {
          if (p.on !== 0) {
            p.on = 0;
            p.el.style.opacity = "0";
          }
          return;
        }
        const l = clamp01((t - p.t0) / 1.12);
        const e = easeOutQuart(l);
        const m = 1 - e;
        const sc = p.s + (1 - p.s) * e;
        p.el.style.opacity = clamp01(l / 0.3).toFixed(3);
        p.el.style.transform = `translate3d(${(p.dx * m).toFixed(1)}px, ${(p.dy * m).toFixed(1)}px, 0) rotate(${(p.r * m).toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        p.on = 1;
      });
      if (solid) solid.style.opacity = assembled ? "1" : "0";

      // 2. hairline
      if (hair) {
        const x2 = easeInOutCubic(clamp01((t - 0.85) / 0.6));
        const x1 = easeInOutCubic(clamp01((t - 1.78) / 0.4));
        hair.style.transform = `translateX(${(x1 * 100).toFixed(2)}%) scaleX(${Math.max(0, x2 - x1).toFixed(4)})`;
        hair.style.opacity = x2 - x1 < 0.002 ? "0" : "1";
      }

      // 3. letters rise
      const rise = (list: SVGPathElement[], start: number) => {
        list.forEach((el, i) => {
          const e = 1 - Math.pow(1 - clamp01((t - start - i * 0.045) / 0.6), 3);
          el.setAttribute("transform", `translate(0 ${(26 * (1 - e)).toFixed(2)})`);
        });
      };
      rise(lettersOne, 1.0);
      rise(lettersTwo, 1.2);

      if (t < 2.3) {
        const sx = 0.4206 * wrap.offsetWidth * (1 - easeInOutCubic(clamp01((t - 0.95) / 0.7)));
        wrap.style.transform = `translate3d(${sx.toFixed(1)}px, 0, 0)`;
      }

      // 4. glide into header
      if (t >= 2.3) {
        if (!from) {
          const navLogo = document.querySelector<HTMLElement>("[data-nav-logo]");
          const a = wrap.getBoundingClientRect();
          const b = navLogo ? navLogo.getBoundingClientRect() : null;
          from = { x: a.left, y: a.top, w: a.width };
          to = b && b.width ? { x: b.left, y: b.top, w: b.width } : { x: a.left, y: a.top - 40, w: a.width * 0.6 };
        }
        const f = from;
        const g = to as Box;
        const e2 = easeInOutCubic(clamp01((t - 2.3) / 0.6));
        wrap.style.transform = `translate3d(${((g.x - f.x) * e2).toFixed(1)}px, ${((g.y - f.y) * e2).toFixed(1)}px, 0) scale(${(1 + (g.w / f.w - 1) * e2).toFixed(4)})`;
      }
      bg.style.opacity = (1 - clamp01((t - 2.3) / 0.45)).toFixed(3);
      return t >= 2.95;
    };

    const tick = (now: number) => {
      if (!active) return;
      if (last === null) last = now;
      clock += Math.min(0.25, Math.max(0, (now - last) / 1000));
      last = now;
      let done = true;
      try {
        done = frameAt((clock - 0.12) / 0.95);
      } catch {
        done = true;
      }
      if (done) stop(true);
      else raf = requestAnimationFrame(tick);
    };

    const play = () => {
      if (prefersReducedMotion()) {
        ov.style.display = "none";
        return;
      }
      if (document.visibilityState === "hidden") {
        if (!onVisible) {
          onVisible = () => {
            if (document.visibilityState === "hidden") return;
            document.removeEventListener("visibilitychange", onVisible as () => void);
            onVisible = null;
            play();
          };
          document.addEventListener("visibilitychange", onVisible);
        }
        return;
      }
      stop(false);

      ov.style.display = "";
      ov.style.position = "";
      ov.style.top = "";
      ov.style.bottom = "";
      ov.style.height = "";
      ov.style.animation = "none";
      void ov.offsetWidth;
      ov.style.animation = "";

      const real = window.innerHeight <= 1600;
      if (real) {
        if (window.scrollY > 0) window.scrollTo(0, 0);
        prevOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
        lock();
        locked = true;
        const rc = ov.getBoundingClientRect();
        if (Math.abs(rc.top) > 2 || rc.height > window.innerHeight * 1.05) {
          ov.style.position = "absolute";
          ov.style.top = "0px";
          ov.style.bottom = "auto";
          ov.style.height = `${window.innerHeight}px`;
        }
      }

      const W = window.innerWidth;
      const H = real ? window.innerHeight : ov.offsetHeight || window.innerHeight;
      let seed = (Date.now() % 100000) + 11;
      const rnd = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      };
      rnd();
      rnd();
      const base = rnd() * Math.PI * 2;
      const pieceEls = Array.from(ov.querySelectorAll<HTMLElement>("[data-intro-piece]"));
      pieces = pieceEls.map((el, i) => {
        const a = base + i * ((Math.PI * 2) / pieceEls.length) + (rnd() - 0.5) * 0.9;
        const dist = 0.24 + rnd() * 0.14;
        const sgn = rnd() < 0.5 ? -1 : 1;
        return {
          el,
          dx: Math.cos(a) * dist * W,
          dy: Math.sin(a) * dist * H * 1.15,
          r: sgn * (18 + rnd() * 40),
          s: 1.5 + rnd() * 0.7,
          t0: 0.04 + i * 0.07 + rnd() * 0.06,
        };
      });
      solid = ov.querySelector<HTMLElement>("[data-intro-solid]");
      hair = ov.querySelector<HTMLElement>("[data-intro-hairline]");
      lettersOne = Array.from(ov.querySelectorAll<SVGPathElement>('[data-intro-letter="1"]'));
      lettersTwo = Array.from(ov.querySelectorAll<SVGPathElement>('[data-intro-letter="2"]'));
      from = null;
      to = null;
      active = true;
      setIntroActive(true);
      frameAt(-1);
      clock = 0;
      last = null;
      raf = requestAnimationFrame(tick);
      safety = setTimeout(() => stop(true), 6500);
    };

    let wasReal = isRealViewport();
    const onResize = () => {
      const real = isRealViewport();
      if (real && !wasReal) play();
      wasReal = real;
    };
    window.addEventListener("resize", onResize);
    if (wasReal) play();
    else ov.style.display = "none";

    const offReplay = onIntroReplay(play);

    return () => {
      offReplay();
      window.removeEventListener("resize", onResize);
      if (onVisible) document.removeEventListener("visibilitychange", onVisible);
      stop(false);
    };
  }, [lock, unlock]);

  const svgClass = "absolute inset-0 block size-full overflow-hidden fill-secondary";

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-100 flex items-center justify-center pointer-events-none animate-intro-safe motion-reduce:hidden!"
    >
      <div ref={bgRef} className="absolute inset-0 bg-white" />
      <div ref={wrapRef} className="relative w-[min(560px,76vw)] h-0 pt-[min(104.774px,14.2194vw)] origin-top-left will-change-transform">
        {/* mark */}
        <div className="absolute left-0 top-0 w-[16.4516%] h-full">
          {markPieces.map((piece, i) => (
            <div
              key={i}
              data-intro-piece
              className="absolute inset-0 opacity-0 will-change-[transform,opacity]"
              style={{ clipPath: piece.clipPath, transformOrigin: piece.origin }}
            >
              <svg viewBox="0 0 51 58" aria-hidden="true" focusable="false" className={svgClass}>
                <path fillRule="evenodd" d={introMarkPath} />
              </svg>
            </div>
          ))}
          <div data-intro-solid className="absolute inset-0 opacity-0">
            <svg viewBox="0 0 51 58" aria-hidden="true" focusable="false" className={svgClass}>
              <path fillRule="evenodd" d={introMarkPath} />
            </svg>
          </div>
        </div>

        <div
          data-intro-hairline
          className="absolute left-[20.4194%] top-[48.75%] w-[79.5806%] h-[max(1px,0.95%)] bg-secondary origin-left"
          style={{ transform: "scaleX(0)" }}
        />

        <div className="absolute left-[19.3548%] top-0 w-[81.9355%] h-[42.4138%] overflow-hidden">
          <svg viewBox="60 0 254 24.6" aria-hidden="true" focusable="false" className={svgClass}>
            {introRowOneLetters.map((d) => (
              <path key={d} data-intro-letter="1" d={d} transform="translate(0 26)" />
            ))}
          </svg>
        </div>
        <div className="absolute left-[19.3548%] top-[53.7931%] w-[81.9355%] h-[41.3793%] overflow-hidden">
          <svg viewBox="60 31.2 254 24" aria-hidden="true" focusable="false" className={svgClass}>
            {introRowTwoLetters.map((d) => (
              <path key={d} data-intro-letter="2" d={d} transform="translate(0 26)" />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
