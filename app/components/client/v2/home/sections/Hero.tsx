"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { clamp, ease, lerp, seg } from "@/lib/animation";
import { heroState } from "@/lib/heroState";
import { isIntroDone, useIntroDone } from "@/lib/introState";
import { useLenis } from "@/app/components/client/layout/LenisProvider";
import HeroHotspot from "../hero/HeroHotspot";
import { IH, IW } from "../hero/geometry";
import { createHeroScene } from "../hero/scene";
import type { HeroData } from "../types";

/** The last part of the pin holds on the finished image so the pointers can be used. */
const HOLD = 3.3;
/** Scroll distance (in viewport heights) that maps onto the whole sequence. */
const SPAN = 1.6;
/** Time the plan takes to draw itself once the intro is done. */
const PLAN_MS = 1700;

/**
 * Banner, pinned for 360vh and scrubbed by scroll:
 * hand-drawn plan → massing model rising out of it (WebGL) → clay render →
 * photograph wiped in → headline and pointers.
 */
export default function Hero({ data }: { data: HeroData }) {
  const { scrollTo } = useLenis();
  const introDone = useIntroDone();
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
  const captionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const hotspotRefs = useRef<HTMLAnchorElement[]>([]);
  const stepRefs = useRef<HTMLButtonElement[]>([]);

  useEffect(() => {
    const hero = heroRef.current!;
    const stage = stageRef.current!;
    const hotspots = hotspotRefs.current;
    const steps = stepRefs.current;

    // Pointers are positioned in photo pixels, mapped through object-fit: cover.
    const placeHotspots = () => {
      const W = stage.clientWidth,
        H = stage.clientHeight;
      const sc = Math.max(W / IW, H / IH);
      const ox = (W - IW * sc) / 2,
        oy = (H - IH * sc) / 2;
      hotspots.forEach((h, i) => {
        h.style.left = ox + data.hotspots[i].x * sc + "px";
        h.style.top = oy + data.hotspots[i].y * sc + "px";
      });
    };

    // next/font exposes the hashed family name of Architects Daughter on <html>.
    const sketchFont = getComputedStyle(document.documentElement).getPropertyValue("--font-architects").trim();
    const scene = createHeroScene(canvasRef.current!, stage, `${sketchFont || '"Architects Daughter"'}, cursive`);
    if (!scene) canvasRef.current!.hidden = true;

    const onResize = () => {
      placeHotspots();
      scene?.resize();
    };
    window.addEventListener("resize", onResize);
    placeHotspots();

    let v = 0,
      planT = 0,
      planStart = 0,
      last = 0,
      raf = 0;

    const tick = () => {
      const now = performance.now();
      if (isIntroDone() && !planStart) planStart = now;
      if (planStart && planT < 1) planT = clamp((now - planStart) / PLAN_MS, 0, 1);

      const scrolled = -hero.getBoundingClientRect().top;
      const target = clamp((scrolled / (innerHeight * SPAN)) * HOLD, 0, 3);

      // The stage recedes as the next section slides over it.
      const recede = clamp((scrolled - innerHeight * SPAN) / innerHeight, 0, 1);
      stage.style.transform = recede ? `scale(${1 - recede * 0.06})` : "";
      stage.style.filter = recede ? `brightness(${1 - recede * 0.45})` : "";

      // Ease towards the scroll target.
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      v += (target - v) * (1 - Math.exp(-dt * 7));
      if (Math.abs(target - v) < 0.0008) v = target;
      heroState.v = v;

      const clay = seg(v, 1.05, 2),
        photo = seg(v, 2, 2.7),
        fin = seg(v, 2.65, 2.95);
      scene?.render(v, planT);
      canvasRef.current!.style.opacity = String(1 - ease(seg(v, 1.3, 2)));
      if (linesRef.current) linesRef.current.style.opacity = scene ? "0" : String(1 - ease(clay));
      clayRef.current!.style.opacity = String(ease(clay));

      // Diagonal wipe from sketch to photograph, with a glowing edge.
      const m = lerp(-20, 120, ease(photo));
      photoRef.current!.style.clipPath = `polygon(0 0,${m}% 0,${m - 18}% 100%,0 100%)`;
      edgeLineRef.current!.setAttribute("x1", String(m));
      edgeLineRef.current!.setAttribute("x2", String(m - 18));
      edgeRef.current!.style.opacity = photo > 0.01 && photo < 0.99 ? "1" : "0";

      gridRef.current!.style.opacity = String(0.6 * (1 - ease(seg(v, 0.6, 1.6))));
      shadeRef.current!.style.opacity = String(ease(fin));
      captionRef.current!.style.opacity = String(1 - seg(v, 0, 0.35));
      headlineRef.current!.style.opacity = String(ease(fin));
      headlineRef.current!.style.transform = `translateY(${lerp(24, 0, ease(fin))}px)`;

      hotspots.forEach((h) => h.toggleAttribute("data-show", v > 2.8));
      const active = v < 0.5 ? 0 : v < 1.5 ? 1 : v < 2.5 ? 2 : 3;
      steps.forEach((s, i) => s.toggleAttribute("data-on", i === active));
      stage.toggleAttribute("data-dark", v > 2.4);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      scene?.dispose();
      heroState.v = 0;
    };
  }, [data.hotspots]);

  const goToStep = (i: number) => {
    const hero = heroRef.current;
    if (hero) scrollTo(hero.offsetTop + innerHeight * SPAN * Math.min(1, (i === 3 ? 3.1 : i) / HOLD));
  };

  return (
    <section id="hero" ref={heroRef} className="relative h-[360vh]">
      <div
        ref={stageRef}
        className="group/stage sticky top-0 h-screen origin-[50%_40%] overflow-hidden bg-paper will-change-[transform,filter]"
      >
        <div ref={gridRef} className="bg-blueprint absolute inset-0 opacity-60" />
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block size-full" />

        <Image ref={clayRef} src={data.images.clay} alt="" fill sizes="100vw" className="object-cover opacity-0" />
        <Image
          ref={photoRef}
          src={data.images.photo}
          alt={data.images.photoAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover [clip-path:polygon(0_0,0_0,0_100%,0_100%)]"
        />
        {data.images.lines && (
          <Image
            ref={linesRef}
            src={data.images.lines}
            alt=""
            fill
            sizes="100vw"
            className={cn(
              "object-cover transition-[clip-path] duration-1600 ease-in-out-quart",
              introDone ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]",
            )}
          />
        )}

        <svg
          ref={edgeRef}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full opacity-0"
        >
          <line
            ref={edgeLineRef}
            x1="0"
            y1="0"
            x2="0"
            y2="100"
            className="stroke-white stroke-2 drop-shadow-[0_0_6px_rgba(255,255,255,.9)] [vector-effect:non-scaling-stroke]"
          />
        </svg>
        <div
          ref={shadeRef}
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(20,20,20,.62),rgba(20,20,20,0)_50%),linear-gradient(180deg,rgba(20,20,20,.3),rgba(20,20,20,0)_20%)] opacity-0"
        />

        <div ref={captionRef} className="absolute top-[110px] left-pad max-w-[460px] bg-paper/92 px-[22px] pt-[18px] pb-4">
          <h2 className="font-display mt-3 text-30 leading-[1.25]">{data.caption.title}</h2>
          <p className="mt-2.5 text-[12px] tracking-[0.16em] text-soft uppercase">{data.caption.note}</p>
        </div>

        <div ref={headlineRef} className="pointer-events-none absolute bottom-[clamp(70px,10vh,110px)] left-pad text-white opacity-0">
          <h1 className="font-display text-86 leading-[1.02] [text-shadow:0_2px_30px_rgba(0,0,0,.2)]">
            {data.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </div>

        {data.hotspots.map((h, i) => (
          <HeroHotspot
            key={h.label}
            data={h}
            index={i}
            ref={(el) => {
              if (el) hotspotRefs.current[i] = el;
            }}
          />
        ))}

        <div className="absolute bottom-[34px] left-pad flex gap-7 bg-paper/88 px-3.5 py-[9px] text-[10px] tracking-[0.24em] text-ink uppercase transition-colors duration-500 group-data-dark/stage:bg-transparent group-data-dark/stage:text-white">
          {data.steps.map((label, i) => (
            <button
              key={label}
              type="button"
              ref={(el) => {
                if (el) stepRefs.current[i] = el;
              }}
              onClick={() => goToStep(i)}
              className="cursor-pointer uppercase opacity-35 transition-opacity duration-400 data-on:opacity-100"
            >
              <b className="font-display mr-2 text-terra">{String(i + 1).padStart(2, "0")}</b>
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
