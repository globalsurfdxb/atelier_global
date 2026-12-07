"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { OverviewData } from "../types";
import { portfolioData, sketchModels } from "../data";
import { buildSketch, drawSketch, type BuiltSketch } from "../sketchRenderer";
import RollButton from "../../common/RollButton";
import BlurRevealText from "../../animations/BlurRevealText";
import { blurSplit, type BlurMode } from "../../animations/blurReveal";
import { prefersReducedMotion } from "@/lib/motion";
import { useLenis } from "../../layout/LenisProvider";

type SketchCanvas = HTMLCanvasElement & { _cw?: number; _ch?: number; _dpr?: number; _key?: string };

const lerpStops = (v: number, xs: number[], ys: number[]) => {
  if (v <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) {
    if (v <= xs[i]) return ys[i - 1] + ((ys[i] - ys[i - 1]) * (v - xs[i - 1])) / (xs[i] - xs[i - 1]);
  }
  return ys[ys.length - 1];
};
const easeInOutCubic = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

const sketchMask =
  "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent), linear-gradient(to bottom, transparent, #000 8%, #000 90%, transparent)";

export default function Overview({ data }: { data: OverviewData }) {
  const { onScroll: onLenisScroll } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const sketchRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [mode, setMode] = useState<BlurMode>("off");

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    let modeNow: BlurMode = "off";
    const setModeOnce = (next: BlurMode) => {
      if (next === modeNow) return;
      modeNow = next;
      setMode(next);
    };

    let tp = 0;
    let tv = 0;
    let tt = 0;
    let px = 0;
    let pvx = 0;
    let ptx = 0;
    let py = 0;
    let pvy = 0;
    let pty = 0;
    let raf: number | null = null;
    let last = 0;
    let visible = true;
    let band: { W: number; H: number; top: number; bottom: number } | null = null;
    const built: BuiltSketch[] = [];

    const ovBand = (W: number, H: number) => {
      if (band && band.W === W && band.H === H) return band;
      const t = titleRef.current;
      const p = paraRef.current;
      let top = H * 0.32;
      let bottom = H * 0.64;
      if (t && p && p.offsetHeight) {
        top = t.offsetTop + p.offsetTop;
        bottom = top + p.offsetHeight;
      }
      band = { W, H, top, bottom };
      return band;
    };

    const apply = () => {
      const W = pin.clientWidth;
      const H = pin.clientHeight;
      const mob = W < 768;
      const q = Math.min(1, tp / 0.5);
      const zr = Math.max(0, Math.min(1, (tp - 0.52) / 0.42));
      const lz = Math.max(0, Math.min(1, (zr - 0.12) / 0.88));
      const zm = easeInOutCubic(lz);

      const next: BlurMode = zr >= 0.4 ? "off" : visible ? "on" : modeNow === "on" ? "hide" : modeNow;
      setModeOnce(next);

      const pan = mob ? 14 : 30;
      pin.style.perspective = `${mob ? 900 : 1200}px`;

      const sks = sketchRefs.current;
      if (W >= 1100 && sks.length) {
        const b = ovBand(W, H);
        const sm = Math.max(32, W * 0.04);
        const base = Math.max(200, Math.min(340, W * 0.2));
        const aL = sketchModels[0].aspect;
        const aR = sketchModels[1].aspect;
        const topRoom = b.top - 20 - 84;
        const botRoom = H - 24 - (b.bottom + 20);
        const swR = Math.max(150, Math.min(base, topRoom / aR));
        const swL = Math.max(150, Math.min(base, botRoom / aL));
        const hR = swR * aR;
        const hL = swL * aL;
        const yR = b.top - 20 - Math.max(0, topRoom - hR) * 0.15 - hR / 2 - H / 2;
        const yL = b.bottom + 20 + Math.max(0, botRoom - hL) * 0.15 + hL / 2 - H / 2;
        const cfgs = [
          { x: -(W / 2 - sm - swL / 2), y: yL, w: swL, st: 0.05 },
          { x: W / 2 - sm - swR / 2, y: yR, w: swR, st: 0.1 },
        ];
        const fade = 1 - lerpStops(zr, [0, 0.3], [0, 1]);
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        for (let k = 0; k < cfgs.length; k++) {
          const el = sks[k] as (HTMLDivElement & { _w?: string }) | null;
          if (!el) continue;
          const cf = cfgs[k];
          const M = sketchModels[k];
          const pA = Math.max(0, Math.min(1, (q - cf.st) / 0.45));
          const pB = Math.max(0, Math.min(1, (q - cf.st - 0.35) / 0.45));
          const pc = easeInOutCubic(Math.max(0, Math.min(1, (q - cf.st - 0.15) / 0.7)));
          const op = lerpStops(pA, [0, 0.15], [0, 1]) * fade;
          const wpx = `${cf.w.toFixed(1)}px`;
          if (el._w !== wpx) {
            el._w = wpx;
            el.style.width = wpx;
          }
          el.style.opacity = op.toFixed(3);
          el.style.visibility = op <= 0.001 ? "hidden" : "visible";
          el.style.transform = `translate3d(calc(-50% + ${cf.x.toFixed(1)}px), calc(-50% + ${(cf.y + 14 * (1 - pA)).toFixed(1)}px), 0)`;
          if (op <= 0.001) continue;

          const cv = el.querySelector("canvas") as SketchCanvas | null;
          const ctx = cv?.getContext("2d");
          if (!cv || !ctx) continue;
          const cw = Math.round(cf.w);
          const ch = Math.round(cf.w * M.aspect);
          if (cv._cw !== cw || cv._ch !== ch || cv._dpr !== dpr) {
            cv._cw = cw;
            cv._ch = ch;
            cv._dpr = dpr;
            cv._key = "";
            cv.width = Math.round(cw * dpr);
            cv.height = Math.round(ch * dpr);
            cv.style.height = `${ch}px`;
          }
          const yaw = M.cam.yaw[0] + (M.cam.yaw[1] - M.cam.yaw[0]) * pc + px * 0.05;
          const pitch = M.cam.pitch[0] + (M.cam.pitch[1] - M.cam.pitch[0]) * pc - py * 0.015;
          const key = [pA.toFixed(3), pB.toFixed(3), yaw.toFixed(4), pitch.toFixed(4)].join("|");
          if (cv._key === key) continue;
          cv._key = key;
          if (!built[k]) built[k] = buildSketch(M);
          const tg = [0, 1, 2].map((i) => M.target[0][i] + (M.target[1][i] - M.target[0][i]) * pc) as [number, number, number];
          drawSketch(ctx, built[k], {
            w: cw,
            h: ch,
            dpr,
            yaw,
            pitch,
            dist: M.cam.dist[0] + (M.cam.dist[1] - M.cam.dist[0]) * pc,
            f: M.f[0] + (M.f[1] - M.f[0]) * pc,
            cx: M.cx,
            cy: M.cy,
            target: tg,
            pA,
            pB,
            color: "#565656",
            bg: "#FFFFFF",
          });
        }
      }

      if (titleRef.current) {
        const sc = lerpStops(q, [0, 0.4, 1], [0.94, 1, 1]);
        const to = 1 - lerpStops(zr, [0, 0.35], [0, 1]);
        titleRef.current.style.transform = `scale(${sc.toFixed(4)})`;
        titleRef.current.style.opacity = to.toFixed(3);
      }
      if (promptRef.current) {
        promptRef.current.style.opacity = lerpStops(q, [0, 0.12], [1, 0]).toFixed(3);
      }
      const lens = lensRef.current;
      if (lens) {
        const cx = W / 2 - px * pan * 0.4;
        const cy = H / 2 - py * pan * 0.4;
        const rMax = Math.sqrt(Math.pow(Math.max(cx, W - cx), 2) + Math.pow(Math.max(cy, H - cy), 2)) + 2;
        const r = rMax * zm;
        lens.style.visibility = lz > 0 ? "visible" : "hidden";
        lens.style.opacity = lerpStops(lz, [0, 0.08], [0, 1]).toFixed(3);
        lens.style.clipPath = zr >= 1 ? "none" : `circle(${r.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const steps = 4;
      const h = dt / steps;
      for (let s = 0; s < steps; s++) {
        tv += (180 * (tt - tp) - 27 * tv) * h;
        tp += tv * h;
        pvx += ((60 * (ptx - px) - 25 * pvx) / 0.5) * h;
        px += pvx * h;
        pvy += ((60 * (pty - py) - 25 * pvy) / 0.5) * h;
        py += pvy * h;
      }
      const settled =
        Math.abs(tt - tp) < 0.0001 &&
        Math.abs(tv) < 0.0005 &&
        Math.abs(ptx - px) < 0.001 &&
        Math.abs(pty - py) < 0.001 &&
        Math.abs(pvx) < 0.001 &&
        Math.abs(pvy) < 0.001;
      if (settled) {
        tp = tt;
        px = ptx;
        py = pty;
        tv = 0;
        pvx = 0;
        pvy = 0;
      }
      apply();
      raf = settled ? null : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const updateTarget = (snap: boolean) => {
      let p = 0.46;
      visible = true;
      if (section.offsetHeight > window.innerHeight * 1.5) {
        const rect = section.getBoundingClientRect();
        visible = rect.bottom > window.innerHeight * 0.25 && rect.top < window.innerHeight * 0.75;
        const top = rect.top + window.scrollY;
        const dist = section.offsetHeight - window.innerHeight;
        p = Math.max(0, Math.min(1, (window.scrollY - top) / dist));
      }
      tt = p;
      if (snap) {
        tp = p;
        tv = 0;
        apply();
        return;
      }
      kick();
    };

    const onScroll = () => updateTarget(false);
    const onResize = () => {
      band = null;
      updateTarget(false);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion() || !data.pointerParallax) return;
      ptx = (e.clientX / window.innerWidth - 0.5) * 2;
      pty = (e.clientY / window.innerHeight - 0.5) * 2;
      kick();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const offLenisScroll = onLenisScroll(onScroll);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    let alive = true;
    document.fonts?.ready.then(() => {
      if (!alive) return;
      band = null;
      apply();
    });
    updateTarget(true);

    return () => {
      alive = false;
      window.removeEventListener("scroll", onScroll);
      offLenisScroll();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [data, onLenisScroll]);

  return (
    <section ref={sectionRef} id="overview" aria-labelledby="overview-title" className="relative bg-white text-primary scrub:h-[500vh]">
      <div
        ref={pinRef}
        className="relative h-[clamp(640px,62.5vw,900px)] overflow-clip flex items-center justify-center perspective-[1200px] select-none scrub:sticky scrub:top-0 scrub:h-screen"
      >
        <div
          ref={titleRef}
          className="relative z-2 flex flex-col items-center gap-12 w-full max-w-[1134px] px-6 text-center pointer-events-none will-change-[transform,opacity]"
        >
          <h2 id="overview-title" className="tag-pill m-0 font-normal">
            <BlurRevealText text={data.tag} words={blurSplit(data.tag, mode, true)} mode={mode} />
          </h2>
          <p ref={paraRef} className="section-title m-0 w-full max-w-[1086px] text-balance">
            <BlurRevealText text={data.text} words={blurSplit(data.text, mode, true)} mode={mode} />
          </p>
          <RollButton text={data.cta.text} link={data.cta.link} variant="dark" btnClass="pointer-events-auto" />
        </div>

        <div
          ref={promptRef}
          aria-hidden="true"
          className="absolute left-1/2 bottom-8 z-20 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none text-11 tracking-[0.3em] uppercase text-secondary"
        >
          <span>Scroll</span>
          <span className="block w-px h-6 bg-secondary" />
        </div>

        <div aria-hidden="true" className="absolute inset-0 z-1 pointer-events-none transform-3d">
          {sketchModels.map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                sketchRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-1/2 w-[clamp(170px,15vw,260px)] opacity-0 invisible pointer-events-none will-change-[transform,opacity] max-[1100px]:hidden"
            >
              <canvas
                aria-hidden="true"
                className="block w-full"
                style={{
                  WebkitMaskImage: sketchMask,
                  WebkitMaskComposite: "source-in",
                  maskImage: sketchMask,
                  maskComposite: "intersect",
                }}
              />
            </div>
          ))}
        </div>

        <div
          ref={lensRef}
          aria-hidden="true"
          className="absolute inset-0 z-5 pointer-events-none invisible opacity-0"
          style={{ clipPath: "circle(0px at 50% 50%)" }}
        >
          <div className="absolute inset-0 overflow-clip">
            <Image
              src={data.lensImage}
              alt=""
              fill
              sizes="100vw"
              className="block object-cover origin-center"
              style={{ transform: "translate3d(0, 0, 0) scale(1.25)" }}
            />
          </div>
          <div className="absolute inset-0 bg-primary" style={{ opacity: portfolioData.slideTint }} />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(51,51,51,.5) 0%, rgba(51,51,51,0) 18%, rgba(51,51,51,0) 30%, rgba(51,51,51,.4) 48%, rgba(51,51,51,0) 62%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
