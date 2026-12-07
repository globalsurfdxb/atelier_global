"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { heroState } from "@/lib/heroState";
import { useLenis } from "../../layout/LenisProvider";
import { IH, IW } from "../hero/geometry";
import { createHeroScene, type HeroScene } from "../hero/scene";
import type { HeroData } from "../types";
import "@/app/styles/hero.css";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);

/** The last part of the pin holds on the finished image so the pointers can be used. */
const HOLD = 3.3;
/** Scroll distance (in viewport heights) that maps onto the whole sequence. */
const SPAN = 1.6;

/**
 * Banner: a hand-drawn plan → the massing model rising out of it (WebGL) →
 * clay render → photograph wiped in → headline and pointers. Scrubbed by
 * scroll inside a 360vh pinned section.
 */
export default function Hero({ data }: { data: HeroData }) {
  const { scrollTo } = useLenis();
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clayRef = useRef<HTMLImageElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const linesRef = useRef<HTMLImageElement>(null);
  const edgeRef = useRef<SVGSVGElement>(null);
  const edgeLineRef = useRef<SVGLineElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const hotspotRefs = useRef<HTMLAnchorElement[]>([]);
  const stepRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const hero = heroRef.current!;
    const stage = stageRef.current!;
    const hss = hotspotRefs.current;
    const steps = stepRefs.current;

    const placeHotspots = () => {
      const W = stage.clientWidth,
        H = stage.clientHeight;
      const sc = Math.max(W / IW, H / IH);
      const ox = (W - IW * sc) / 2,
        oy = (H - IH * sc) / 2;
      hss.forEach((h, i) => {
        h.style.left = ox + data.hotspots[i].x * sc + "px";
        h.style.top = oy + data.hotspots[i].y * sc + "px";
      });
    };

    const sketchFont =
      getComputedStyle(document.documentElement).getPropertyValue("--font-sketch").trim() || '"Architects Daughter"';
    const three: HeroScene | null = createHeroScene(canvasRef.current!, stage, `${sketchFont}, "Comic Sans MS", cursive`);
    if (!three) stage.classList.add("no3d");

    const onResize = () => {
      placeHotspots();
      three?.resize();
    };
    window.addEventListener("resize", onResize);
    placeHotspots();

    let V = 0,
      planT = 0,
      planStart = 0,
      hLast = 0,
      raf = 0;

    const tick = () => {
      const now = performance.now();
      if (document.body.classList.contains("ready") && planStart === 0) planStart = now;
      if (planStart && planT < 1) planT = clamp((now - planStart) / 1700, 0, 1);

      const hs = -hero.getBoundingClientRect().top;
      const VT = clamp((hs / (innerHeight * SPAN)) * HOLD, 0, 3);

      // The stage recedes as the next section slides over it.
      const o = clamp((hs - innerHeight * SPAN) / innerHeight, 0, 1);
      stage.style.transform = o ? `scale(${1 - o * 0.06})` : "";
      stage.style.filter = o ? `brightness(${1 - o * 0.45})` : "";

      const dt = Math.min(0.05, (now - (hLast || now)) / 1000);
      hLast = now;
      V += (VT - V) * (1 - Math.exp(-dt * 7));
      if (Math.abs(VT - V) < 0.0008) V = VT;
      heroState.v = V;

      const clay = seg(V, 1.05, 2),
        photo = seg(V, 2, 2.7),
        fin = seg(V, 2.65, 2.95);
      three?.render(V, planT);
      canvasRef.current!.style.opacity = String(1 - ease(seg(V, 1.3, 2)));
      if (linesRef.current) linesRef.current.style.opacity = three ? "0" : String(1 - ease(clay));
      clayRef.current!.style.opacity = String(ease(clay));

      const m = lerp(-20, 120, ease(photo));
      photoRef.current!.style.clipPath = `polygon(0 0,${m}% 0,${m - 18}% 100%,0 100%)`;
      edgeLineRef.current!.setAttribute("x1", String(m));
      edgeLineRef.current!.setAttribute("x2", String(m - 18));
      edgeRef.current!.style.opacity = photo > 0.01 && photo < 0.99 ? "1" : "0";

      gridRef.current!.style.opacity = String(0.6 * (1 - ease(seg(V, 0.6, 1.6))));
      shadeRef.current!.style.opacity = String(ease(fin));
      capRef.current!.style.opacity = String(1 - seg(V, 0, 0.35));
      const hl = headlineRef.current!;
      hl.style.opacity = String(ease(fin));
      hl.style.transform = `translateY(${lerp(24, 0, ease(fin))}px)`;

      const on = V > 2.8;
      hss.forEach((h) => h.classList.toggle("show", on));
      const st = V < 0.5 ? 0 : V < 1.5 ? 1 : V < 2.5 ? 2 : 3;
      steps.forEach((s, i) => s.classList.toggle("on", i === st));
      stage.classList.toggle("dark", V > 2.4);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      three?.dispose();
      heroState.v = 0;
    };
  }, [data.hotspots]);

  const goToStep = (i: number) => {
    const hero = heroRef.current;
    if (!hero) return;
    scrollTo(hero.offsetTop + innerHeight * SPAN * Math.min(1, (i === 3 ? 3.1 : i) / HOLD));
  };

  return (
    <section id="hero" ref={heroRef}>
      <div className="stage" ref={stageRef}>
        <div className="grid" ref={gridRef} />
        <canvas id="h3d" ref={canvasRef} aria-hidden="true" />
        {/* eslint-disable @next/next/no-img-element -- layered full-bleed stills driven per frame */}
        <img className="hl" id="hClay" ref={clayRef} src={data.images.clay} alt="" />
        <img className="hl" id="hPhoto" ref={photoRef} src={data.images.photo} alt={data.images.photoAlt} />
        {data.images.lines && <img className="hl" id="hLines" ref={linesRef} src={data.images.lines} alt="" />}
        {/* eslint-enable @next/next/no-img-element */}
        <svg id="hEdge" ref={edgeRef} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line ref={edgeLineRef} x1="0" y1="0" x2="0" y2="100" />
        </svg>
        <div className="hshade" ref={shadeRef} />
        <div className="stagecap" ref={capRef}>
          <h2 className="disp">{data.caption.title}</h2>
          <p>{data.caption.note}</p>
        </div>
        <div className="headline" ref={headlineRef}>
          <h1 className="disp">
            {data.headline.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>
        </div>
        {data.hotspots.map((h, i) => (
          <a
            key={h.label}
            className={h.left ? "hs left" : "hs"}
            href={h.href}
            style={{ "--i": i } as CSSProperties}
            ref={(el) => {
              if (el) hotspotRefs.current[i] = el;
            }}
          >
            <span className="ln" />
            <span className="dot" />
            <span className="lab">
              <b>{h.label}</b> <em>{h.detail}</em>
            </span>
          </a>
        ))}
        <div className="steps">
          {data.steps.map((s, i) => (
            <span
              key={s}
              ref={(el) => {
                if (el) stepRefs.current[i] = el;
              }}
              role="button"
              tabIndex={0}
              onClick={() => goToStep(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  goToStep(i);
                }
              }}
            >
              <b>{String(i + 1).padStart(2, "0")}</b>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
