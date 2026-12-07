"use client";

import { useEffect, useRef } from "react";
import { clamp, ease, easeQuad, lerp, prefersReducedMotion, seg } from "@/lib/animation";
import { markLeft, markRight } from "../../art/logo";
import SectionLabel from "@/app/components/client/common/SectionLabel";
import UnderlineLink from "@/app/components/client/common/UnderlineLink";
import type { PortfolioData } from "../types";

/** Autoplay interval; matches the tab progress bar (`after:[transition:scale_6s_linear]`). */
const AUTOPLAY_MS = 6000;
/** Matches `--animate-storey` in globals.css (plus a frame of slack). */
const STOREY_MS = 1420;
/** Caption swap delay, while the old name blurs out. */
const CAPTION_OUT_MS = 480;

/** Outer silhouette of the mark (used as the portal mask) and all its outlines. */
const MARK_MASK = [markRight[0], markLeft[0]].join(" ");
const MARK_LINES = [...markRight, ...markLeft].join(" ");

/** Classes for one letter of the project name; state comes from the heading's `data-state`. */
const CHAR = [
  "inline-block not-italic transition-[translate,opacity,filter] duration-900 ease-smooth [transition-delay:calc(var(--i)*30ms)]",
  "group-data-[state=out]/name:translate-x-[.5em] group-data-[state=out]/name:opacity-0 group-data-[state=out]/name:blur-[4px] group-data-[state=out]/name:duration-[.45s,.35s,.35s] group-data-[state=out]/name:[transition-delay:calc(var(--i)*15ms)]",
  "group-data-[state=pre]/name:-translate-x-[.7em] group-data-[state=pre]/name:opacity-0 group-data-[state=pre]/name:blur-[6px] group-data-[state=pre]/name:transition-none",
].join(" ");
const LOCATION =
  "inline-block [clip-path:inset(0_0_0_0)] transition-[clip-path] delay-250 duration-900 ease-smooth group-data-[state=pre]/meta:[clip-path:inset(0_100%_0_0)] group-data-[state=pre]/meta:transition-none";
/** Header, caption and tabs rise in once the section is mostly on screen. */
const RISE = "z-2 translate-y-[22px] opacity-0 [transition:opacity_.8s,translate_1s_var(--ease-smooth)] group-data-in/port:translate-y-0 group-data-in/port:opacity-100";

/**
 * Four projects, full screen. On entry the first project is seen through the
 * AIS mark and the camera flies into it; projects then change every 6 s (or on
 * hover/click of a tab) with a storey wipe.
 */
export default function Portfolio({ data }: { data: PortfolioData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const baseImgRef = useRef<HTMLImageElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const sliceRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<SVGSVGElement>(null);
  const maskRef = useRef<SVGGElement>(null);
  const linesRef = useRef<SVGGElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<HTMLButtonElement[]>([]);
  const controls = useRef<{ show: (i: number) => void; hover: (on: boolean) => void } | null>(null);

  useEffect(() => {
    const projects = data.projects;
    const section = sectionRef.current!;
    const stage = stageRef.current!;
    const base = baseRef.current!;
    const wipe = wipeRef.current!;
    const slice = sliceRef.current!;
    const name = nameRef.current!;
    const meta = metaRef.current!;
    const tabs = tabRefs.current;
    const reduce = prefersReducedMotion();

    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
      return t;
    };

    let current = -1,
      autoplay: ReturnType<typeof setTimeout> | undefined,
      swap: ReturnType<typeof setTimeout> | undefined,
      visible = false,
      hovering = false;

    projects.forEach((p) => {
      new Image().src = p.image;
    });

    const renderCaption = (i: number) => {
      const p = projects[i];
      const line = document.createElement("span");
      line.className = "block whitespace-nowrap";
      [...p.name].forEach((c, k) => {
        const ch = document.createElement("i");
        ch.className = CHAR;
        ch.setAttribute("aria-hidden", "true");
        ch.style.setProperty("--i", String(k));
        ch.textContent = c === " " ? " " : c;
        line.appendChild(ch);
      });
      name.setAttribute("aria-label", p.name);
      name.replaceChildren(line);
      const loc = document.createElement("span");
      loc.className = LOCATION;
      loc.textContent = p.location;
      meta.replaceChildren(loc);
    };

    function schedule() {
      if (autoplay) clearTimeout(autoplay);
      const tab = tabs[current];
      if (tab) {
        tab.toggleAttribute("data-paused", hovering || !visible);
        if (!hovering && visible) {
          // Restart the progress bar.
          tab.removeAttribute("data-on");
          void tab.offsetWidth;
          tab.setAttribute("data-on", "");
        }
      }
      if (!visible || hovering || reduce) return;
      autoplay = later(() => show((current + 1) % projects.length), AUTOPLAY_MS);
    }

    function show(i: number) {
      if (i === current) return;
      const first = current < 0;
      current = i;
      const p = projects[i];
      tabs.forEach((t, k) => {
        t.toggleAttribute("data-on", k === i);
        t.removeAttribute("data-paused");
      });

      // Caption: old name blurs out, new one slides in.
      name.dataset.state = meta.dataset.state = "out";
      later(
        () => {
          renderCaption(i);
          name.dataset.state = meta.dataset.state = "pre";
          void name.offsetWidth;
          requestAnimationFrame(() => {
            delete name.dataset.state;
            delete meta.dataset.state;
          });
        },
        first ? 0 : CAPTION_OUT_MS,
      );

      if (first) {
        baseImgRef.current!.src = p.image;
        requestAnimationFrame(() => base.setAttribute("data-zoom", ""));
        schedule();
        return;
      }

      // Storey wipe: the new image rises over the old one, then replaces it.
      const img = new Image();
      img.src = p.image;
      const start = () => {
        if (current !== i) return;
        const W = wipe.clientWidth,
          H = wipe.clientHeight;
        const k = Math.max(W / img.naturalWidth, H / img.naturalHeight) * 1.03;
        const w = img.naturalWidth * k,
          h = img.naturalHeight * k;
        slice.style.backgroundImage = `url(${p.image})`;
        slice.style.backgroundSize = `${w}px ${h}px`;
        slice.style.backgroundPosition = `${(W - w) / 2}px ${(H - h) / 2}px`;
        wipe.removeAttribute("data-go");
        void wipe.offsetWidth;
        wipe.setAttribute("data-go", "");
        stage.setAttribute("data-flip", "");
        if (swap) clearTimeout(swap);
        swap = later(() => {
          const bi = baseImgRef.current!;
          bi.style.transition = "none";
          base.style.transition = "none";
          base.removeAttribute("data-zoom");
          bi.src = p.image;
          stage.removeAttribute("data-flip");
          void bi.offsetWidth;
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              wipe.removeAttribute("data-go");
              bi.style.transition = "";
              base.style.transition = "";
              base.setAttribute("data-zoom", "");
            }),
          );
        }, STOREY_MS);
      };
      if (img.complete && img.naturalWidth) start();
      else img.onload = start;
      schedule();
    }

    controls.current = {
      show,
      hover: (on) => {
        hovering = on;
        if (!on) schedule();
      },
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        schedule();
      },
      { threshold: 0.4 },
    );
    io.observe(section);
    show(0);

    // Scroll-driven entry: zoom through the AIS mark into the first project.
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const r = section.getBoundingClientRect();
      const vh = innerHeight,
        W = section.clientWidth,
        H = section.clientHeight;
      if (r.top > vh || r.bottom < 0) return;
      const t = clamp(1 - r.top / vh, 0, 1),
        e = ease(t);
      const z = easeQuad(seg(t, 0.25, 1));
      const vis = Math.min(H, vh - Math.max(0, r.top));
      const cy = Math.max(0, -r.top) + vis / 2; // centre of the visible part
      const s0 = (vis * 0.62) / 1060;
      const sc = s0 * Math.pow(60, z);
      const ax = lerp(467, 150, z),
        ay = lerp(545, 610, z);
      const tf = `translate(${W / 2},${cy}) scale(${sc}) translate(${-ax},${-ay})`;
      maskRef.current!.setAttribute("transform", tf);
      linesRef.current!.setAttribute("transform", tf);
      linesRef.current!.style.opacity = String(1 - seg(seg(t, 0.25, 1), 0.15, 0.45));
      portalRef.current!.style.display = t >= 0.995 ? "none" : "block";
      base.style.transform = wipe.style.transform = `scale(${lerp(1.35, 1, e)})`;
      base.style.filter = `grayscale(${1 - ease(seg(t, 0.4, 0.95))}) brightness(${lerp(0.8, 1, e)})`;
      stage.style.transform = `translateY(${-Math.max(0, r.top) * 0.5}px)`;
      section.toggleAttribute("data-in", t > 0.85);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      timers.forEach(clearTimeout);
      controls.current = null;
    };
  }, [data.projects]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="group/port relative h-screen min-h-[620px] overflow-hidden bg-night text-white"
    >
      {/* Image stage */}
      <div ref={stageRef} className="group/stage absolute inset-0 cursor-pointer will-change-transform">
        <div
          ref={baseRef}
          className="group/base absolute inset-0 transition-[translate] duration-1350 ease-snap will-change-[transform,filter] group-data-flip/stage:-translate-y-[14%]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- source swapped imperatively mid-transition */}
          <img
            ref={baseImgRef}
            alt=""
            className="size-full scale-103 object-cover transition-[scale] duration-6000 ease-linear group-data-zoom/base:scale-110"
          />
        </div>
        <div ref={wipeRef} className="group/wipe invisible absolute inset-0 overflow-hidden data-go:visible">
          <div ref={sliceRef} className="absolute inset-0 bg-no-repeat [clip-path:inset(100%_0_0_0)] group-data-go/wipe:animate-storey" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] bg-size-[calc(100%/6)_100%]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(15,15,15,.78)_0%,rgba(15,15,15,0)_48%),linear-gradient(180deg,rgba(12,12,12,.82)_0%,rgba(12,12,12,.55)_18%,rgba(12,12,12,0)_38%)]" />

      {/* Portal: the section opens through the AIS mark */}
      <svg ref={portalRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-1 size-full">
        <defs>
          <mask id="portfolio-portal" maskUnits="userSpaceOnUse">
            <rect width="100%" height="100%" fill="#fff" />
            <g ref={maskRef}>
              <path d={MARK_MASK} fill="#000" />
            </g>
          </mask>
        </defs>
        <rect width="100%" height="100%" mask="url(#portfolio-portal)" className="fill-night" />
        <g ref={linesRef}>
          <path d={MARK_LINES} fillRule="evenodd" className="fill-paper" />
        </g>
      </svg>

      <div className={`absolute inset-x-pad top-[clamp(90px,12vh,120px)] flex items-start justify-between ${RISE}`}>
        <div>
          <SectionLabel title={data.tag} className="text-coral [text-shadow:0_1px_10px_rgba(0,0,0,.6)]" />
          <h2 className="font-display mt-3 text-30 [text-shadow:0_1px_14px_rgba(0,0,0,.45)]">{data.title}</h2>
        </div>
        <UnderlineLink href={data.allProjects.href} className="[text-shadow:0_1px_14px_rgba(0,0,0,.45)]">
          {data.allProjects.text}
        </UnderlineLink>
      </div>

      <div
        className={`absolute inset-x-pad bottom-[150px] flex flex-col items-start justify-between gap-6 md:bottom-[clamp(110px,15vh,150px)] md:flex-row md:items-end ${RISE}`}
        style={{ transitionDelay: ".12s" }}
      >
        <div>
          <h3 ref={nameRef} className="group/name font-display overflow-hidden pb-[0.06em] text-52 leading-none" />
          <div
            ref={metaRef}
            className="group/meta caps mt-4 flex gap-7 font-normal text-sand transition-opacity duration-400 data-[state=out]:opacity-0"
          />
        </div>
        <a
          href={data.openProject.href}
          className="caps inline-flex items-center gap-3 border border-white/70 px-[22px] py-3.5 transition-colors duration-300 hover:bg-white hover:text-ink"
        >
          {data.openProject.text}
        </a>
      </div>

      <div
        className={`absolute inset-x-pad bottom-[clamp(28px,4vh,44px)] grid grid-cols-2 gap-[clamp(12px,2vw,28px)] md:grid-cols-4 ${RISE}`}
        style={{ transitionDelay: ".24s" }}
      >
        {data.projects.map((p, i) => (
          <button
            key={p.name}
            type="button"
            ref={(el) => {
              if (el) tabRefs.current[i] = el;
            }}
            onMouseEnter={() => {
              controls.current?.hover(true);
              controls.current?.show(i);
            }}
            onMouseLeave={() => controls.current?.hover(false)}
            onClick={() => controls.current?.show(i)}
            className={[
              "relative cursor-pointer pt-4 text-left text-white opacity-50 transition-opacity duration-400 data-on:opacity-100",
              "before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-white/35",
              "after:absolute after:-top-[0.5px] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-terra",
              "data-on:after:scale-x-100 data-on:not-data-paused:after:[transition:scale_6s_linear]",
            ].join(" ")}
          >
            <span className="font-display text-[11px] text-terra-light">{String(i + 1).padStart(2, "0")}</span>
            <span className="mt-2 block text-15 tracking-[0.02em]">{p.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
