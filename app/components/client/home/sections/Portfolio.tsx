"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PortfolioData } from "../types";
import RollButton from "../../common/RollButton";
import ArrowIcon from "../../common/ArrowIcon";
import SliderArrowButton from "../../common/SliderArrowButton";
import BlurRevealText from "../../animations/BlurRevealText";
import { blurSplit, blurSwap, blurSwapOut, type BlurMode } from "../../animations/blurReveal";
import { prefersReducedMotion } from "@/lib/motion";
import { useLenis } from "../../layout/LenisProvider";

type GalleryState = {
  title: number;
  prev: number;
  mode: BlurMode;
  nameOn: boolean;
  swap: boolean;
};

type MaskedImage = HTMLImageElement & { _mask?: string; _tf?: string; _vis?: string };

const FULL_MASK = "linear-gradient(to bottom, black 0%, black 100%)";
const NO_MASK = "linear-gradient(to bottom, transparent 0%, transparent 100%)";

function stripMask(progress: number, count: number, speed: number) {
  const intervals: { top: number; bottom: number }[] = [];
  const step = 100 / count;
  for (let j = 0; j < count; j++) {
    const fromBottom = count - j - 1;
    const lower = (fromBottom + 1) * step;
    const upperGap = fromBottom * step - 0.1;
    const delay = (j / count) * 0.5;
    const adj = Math.max(0, Math.min(1, (progress - delay) * speed));
    if (adj <= 0) continue;
    intervals.push({ top: lower - adj * (lower - upperGap), bottom: lower });
  }
  if (!intervals.length) return NO_MASK;
  intervals.sort((a, b) => a.top - b.top);
  const merged = [{ ...intervals[0] }];
  for (let i = 1; i < intervals.length; i++) {
    const lastRange = merged[merged.length - 1];
    if (intervals[i].top <= lastRange.bottom) lastRange.bottom = Math.max(lastRange.bottom, intervals[i].bottom);
    else merged.push({ ...intervals[i] });
  }
  const stops: string[] = [];
  let cursor = 0;
  for (const m of merged) {
    const t = Math.max(0, m.top);
    const b = Math.min(100, m.bottom);
    if (t > cursor) stops.push(`transparent ${cursor.toFixed(2)}%`, `transparent ${t.toFixed(2)}%`);
    stops.push(`black ${t.toFixed(2)}%`, `black ${b.toFixed(2)}%`);
    cursor = b;
  }
  if (cursor < 100) stops.push(`transparent ${cursor.toFixed(2)}%`, "transparent 100%");
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}

export default function Portfolio({ data }: { data: PortfolioData }) {
  const { onScroll: onLenisScroll } = useLenis();
  const { projects } = data;
  const count = projects.length;

  const sectionRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(MaskedImage | null)[]>([]);

  const [state, setState] = useState<GalleryState>({ title: 0, prev: -1, mode: "off", nameOn: false, swap: false });
  const stateRef = useRef(state);
  const update = useCallback((patch: Partial<GalleryState>) => {
    stateRef.current = { ...stateRef.current, ...patch };
    setState(stateRef.current);
  }, []);

  const anim = useRef({
    pos: 0,
    to: 0,
    from: 0,
    dur: 1100,
    t0: 0,
    titled: false,
    raf: null as number | null,
    warm: false,
    warmTimer: null as ReturnType<typeof setTimeout> | null,
    nameTimer: null as ReturnType<typeof setTimeout> | null,
    hidden: false,
    swapAt: 0,
  });

  const setImg = (img: MaskedImage | null, tf: string, vis: boolean) => {
    if (!img) return;
    if (img._tf !== tf) {
      img._tf = tf;
      img.style.transform = tf;
    }
    const v = vis ? "visible" : "hidden";
    if (img._vis !== v) {
      img._vis = v;
      img.style.visibility = v;
    }
  };
  const setMask = (img: MaskedImage | null, value: string) => {
    if (!img || img._mask === value) return;
    img._mask = value;
    img.style.webkitMaskImage = value;
    img.style.maskImage = value;
  };

  const applyPosition = useCallback(
    (pos: number) => {
      const imgs = imageRefs.current;
      const tc = count - 1;
      const reduced = prefersReducedMotion();
      const sf = reduced ? 1 : 1.25;
      const st = 1;
      const scaleStep = (sf - st) / 2;
      const ip = Math.max(0, Math.min(tc, pos || 0));
      let cur = Math.floor(ip);
      let specific = ip - cur;
      if (cur >= tc) {
        cur = tc;
        specific = 0;
      }
      const scaleFor = (index: number) => {
        const diff = cur + specific - index;
        if (diff <= 0) return sf;
        if (diff >= 2) return st;
        return sf - scaleStep * diff;
      };
      const lo = cur;
      const hi = specific > 0 ? cur + 1 : cur;
      const warm = anim.current.warm;
      const vis = (i: number) => (i >= lo && i <= hi) || (warm && (i === lo - 1 || i === hi + 1));

      setImg(imgs[0], `translate3d(0, 0, 0) scale(${scaleFor(0).toFixed(4)})`, vis(0));
      for (let i = 1; i < count; i++) {
        const img = imgs[i];
        if (!img) continue;
        const ti = i - 1;
        setImg(img, `translate3d(0, 0, 0) scale(${scaleFor(ti).toFixed(4)})`, vis(i));
        if (ti < cur) setMask(img, FULL_MASK);
        else if (ti === cur) setMask(img, reduced ? (specific >= 0.5 ? FULL_MASK : NO_MASK) : stripMask(specific, 20, 2));
        else setMask(img, NO_MASK);
      }
      const fill = fillRef.current as (HTMLDivElement & { _w?: string }) | null;
      if (fill) {
        const fw = `${(Math.min(1, (ip + 1) / count) * 100).toFixed(2)}%`;
        if (fill._w !== fw) {
          fill._w = fw;
          fill.style.width = fw;
        }
      }
    },
    [count],
  );

  const titleTo = useCallback(
    (k: number) => {
      const cur = stateRef.current.title;
      if (k === cur) return;
      const now = performance.now();
      const quick = anim.current.swapAt && now - anim.current.swapAt < 900;
      anim.current.swapAt = now;
      update({ title: k, prev: quick ? -1 : cur, nameOn: true, swap: !quick });
    },
    [update],
  );

  const tickRef = useRef<(now: number) => void>(() => {});
  useEffect(() => {
    tickRef.current = (now: number) => {
      const a = anim.current;
      const t = Math.min(1, Math.max(0, (now - a.t0) / a.dur));
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      a.pos = a.from + (a.to - a.from) * e;
      if (t >= 1) a.pos = a.to;
      applyPosition(a.pos);
      if (!a.titled && t >= 0.3) {
        a.titled = true;
        titleTo(a.to);
      }
      a.raf = t < 1 ? requestAnimationFrame(tickRef.current) : null;
    };
  }, [applyPosition, titleTo]);

  const goTo = (target: number) => {
    const a = anim.current;
    const next = Math.max(0, Math.min(count - 1, target));
    if (next === a.to) return;
    const from = a.pos;
    a.to = next;
    a.warm = true;
    if (a.warmTimer) {
      clearTimeout(a.warmTimer);
      a.warmTimer = null;
    }
    if (prefersReducedMotion()) {
      if (a.raf) cancelAnimationFrame(a.raf);
      a.raf = null;
      a.pos = next;
      applyPosition(next);
      titleTo(next);
      return;
    }
    applyPosition(from);
    a.from = from;
    a.dur = 1100 * Math.max(0.55, Math.min(1.6, Math.abs(next - from)));
    a.t0 = performance.now();
    a.titled = false;
    if (!a.raf) a.raf = requestAnimationFrame(tickRef.current);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const a = anim.current;

    const updateTarget = (snap: boolean) => {
      const rect = section.getBoundingClientRect();
      const tunnel = document.getElementById("overview");
      const overlap = !!(tunnel && tunnel.offsetHeight > window.innerHeight * 1.5);
      let hidden = false;
      if (overlap) hidden = a.hidden ? rect.top > 0.5 : rect.top > 4;
      const wasHidden = a.hidden;
      a.hidden = hidden;
      section.dataset.hidden = String(hidden);

      const inView = !hidden && rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
      const s = stateRef.current;
      const next: Partial<GalleryState> = {};
      if (inView && s.mode !== "on") next.mode = "on";
      else if (!inView && s.mode === "on") {
        next.mode = "hide";
        next.nameOn = false;
        next.swap = false;
      }
      if (next.mode && a.nameTimer) {
        clearTimeout(a.nameTimer);
        a.nameTimer = null;
      }
      if (hidden && !wasHidden) {
        if (a.raf) cancelAnimationFrame(a.raf);
        a.raf = null;
        if (a.warmTimer) clearTimeout(a.warmTimer);
        a.warmTimer = null;
        a.warm = false;
        a.pos = 0;
        a.to = 0;
        applyPosition(0);
        if (s.title) {
          next.title = 0;
          next.prev = -1;
        }
      }
      if (next.mode || next.title !== undefined) update(next);
      if (next.mode === "on") {
        a.nameTimer = setTimeout(() => {
          a.nameTimer = null;
          if (stateRef.current.mode === "on") update({ nameOn: true });
        }, 450);
      }
      if (next.mode === "on" && !a.warm && !a.warmTimer) {
        a.warmTimer = setTimeout(() => {
          a.warmTimer = null;
          a.warm = true;
          if (!a.raf) applyPosition(a.pos);
        }, 900);
      }
      if (snap) applyPosition(a.pos);
    };

    const onScroll = () => updateTarget(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    const offLenisScroll = onLenisScroll(onScroll);
    window.addEventListener("resize", onScroll);
    imageRefs.current.forEach((img) => img?.decode?.().catch(() => {}));
    updateTarget(true);

    return () => {
      window.removeEventListener("scroll", onScroll);
      offLenisScroll();
      window.removeEventListener("resize", onScroll);
      if (a.raf) cancelAnimationFrame(a.raf);
      if (a.warmTimer) clearTimeout(a.warmTimer);
      if (a.nameTimer) clearTimeout(a.nameTimer);
    };
  }, [applyPosition, update, onLenisScroll]);

  const { title, prev, mode, nameOn, swap } = state;
  const isSwap = swap && prev >= 0 && prev !== title;

  const nameFor = (i: number) => {
    const nameMode: BlurMode =
      i === title ? (mode === "on" ? (nameOn ? "on" : "off") : mode === "hide" ? "hide" : "off") : i === prev ? "out" : "off";
    const name = projects[i].name;
    let words;
    if (isSwap && i === prev && nameMode === "out") words = blurSwap(name, "out", 0);
    else if (isSwap && i === title && nameMode === "on")
      words = blurSwap(name, "in", Math.max(0, blurSwapOut(projects[prev].name.length).total - 0.04));
    else words = blurSplit(name, nameMode);
    return { mode: nameMode, words };
  };

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      aria-labelledby="portfolio-title"
      aria-roledescription="carousel"
      className="group/gallery relative bg-primary text-white will-change-[opacity] short:h-[200vh] scrub:-mt-[100vh] scrub:z-1 data-[hidden=true]:opacity-0 data-[hidden=true]:pointer-events-none"
    >
      <div className="relative h-[900px] overflow-clip short:sticky short:top-0 short:h-screen">
        <div className="absolute inset-0">
          {projects.map((project, i) => (
            <div key={project.image} className="absolute inset-0 overflow-clip [transform:translateZ(0)]">
              <Image
                ref={(el) => {
                  imageRefs.current[i] = el as MaskedImage | null;
                }}
                src={project.image}
                alt={project.alt}
                aria-hidden={i !== title}
                fill
                sizes="100vw"
                priority={i === 0}
                className="block object-cover origin-center backface-hidden"
                style={
                  i === 0
                    ? { transform: "translate3d(0, 0, 0) scale(1.25)" }
                    : {
                        transform: "translate3d(0, 0, 0) scale(1.25)",
                        WebkitMaskImage: NO_MASK,
                        maskImage: NO_MASK,
                        WebkitMaskSize: "100% 100%",
                        maskSize: "100% 100%",
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                      }
                }
              />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-0 z-1 pointer-events-none bg-primary" style={{ opacity: data.slideTint }} />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(51,51,51,.5) 0%, rgba(51,51,51,0) 18%, rgba(51,51,51,0) 30%, rgba(51,51,51,.4) 48%, rgba(51,51,51,0) 62%)",
          }}
        />

        {/* top bar */}
        <div className="absolute left-page right-page top-[41px] z-3 flex items-center justify-between gap-6 text-white transition-opacity duration-450 ease-design delay-50 group-data-[hidden=true]/gallery:opacity-0 group-data-[hidden=true]/gallery:transition-none max-sm:top-[104px]">
          <h2 id="portfolio-title" className="tag-pill m-0 font-normal">
            <BlurRevealText text={data.tag} words={blurSplit(data.tag, mode)} mode={mode} />
          </h2>
          <a href={data.allProjects.link} className="group link-underline inline-flex items-center gap-2.5 text-label uppercase">
            <span>
              <BlurRevealText text={data.allProjects.text} words={blurSplit(data.allProjects.text, mode)} mode={mode} />
            </span>
            <ArrowIcon className="group-hover:translate-x-1 group-hover:text-accent" />
          </a>
        </div>

        {/* caption */}
        <div className="absolute left-page right-page top-1/2 z-3 -translate-y-full transition-opacity duration-450 ease-design delay-450 group-data-[hidden=true]/gallery:opacity-0 group-data-[hidden=true]/gallery:transition-none">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] items-end gap-x-6 pb-3.5 max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-y-3">
            <p aria-live="polite" className="m-0 flex items-baseline gap-1.5 text-label max-sm:row-start-2">
              <span className="relative pb-1.5">
                {String(title + 1).padStart(2, "0")}
                <span aria-hidden="true" className="absolute left-0 bottom-0 w-full h-0.5 bg-accent" />
              </span>
              <span>/ {String(count).padStart(2, "0")}</span>
            </p>
            <div className="relative h-[clamp(26px,2.9vw,42px)] overflow-visible max-sm:col-span-full max-sm:row-start-1">
              {projects.map((project, i) => {
                const nm = nameFor(i);
                return (
                  <h3
                    key={project.name}
                    aria-hidden={i !== title}
                    className="project-title absolute inset-x-0 bottom-0 m-0 whitespace-normal text-balance text-center max-sm:text-left"
                  >
                    <BlurRevealText text={project.name} words={nm.words} mode={nm.mode} />
                  </h3>
                );
              })}
            </div>
            <RollButton
              text="Open Project"
              link={projects[title].link}
              variant="light"
              ariaLabel={`Open project: ${projects[title].name}`}
              btnClass="justify-self-end max-sm:row-start-2"
            />
          </div>
          <div className="relative h-0.5">
            <div className="absolute inset-x-0 top-0 h-px bg-white/64" />
            <div ref={fillRef} className="absolute left-0 top-0 h-0.5 w-1/4 bg-accent" />
            <div className="absolute right-0 top-[18px] flex gap-3">
              <SliderArrowButton
                direction="left"
                label="Previous project"
                disabled={title === 0}
                onClick={() => goTo(anim.current.to - 1)}
              />
              <SliderArrowButton
                direction="right"
                label="Next project"
                disabled={title === count - 1}
                onClick={() => goTo(anim.current.to + 1)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
