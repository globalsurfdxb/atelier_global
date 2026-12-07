"use client";

import { useEffect, useRef } from "react";
import type { PortfolioData } from "../types";
import "@/app/styles/portfolio.css";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);

/** Autoplay interval; must match the 6s progress bar transition on `.ptab.on::after`. */
const AUTOPLAY_MS = 6000;
/** Must match the `storey` keyframe duration in portfolio.css. */
const STOREY_MS = 1420;

const MARK_MASK =
  "M884,123 L535,467 L538,602 L417,725 L417,835 L637,1071 L856,861 L856,747 L706,602 L920,395 L920,150 Z M469,15 L316,159 L317,199 L140,23 L14,145 L15,805 L282,1076 L396,964 L395,315 L403,318 L469,388 L612,246 L612,168 Z";
const MARK_LINES =
  "M884,123 L535,467 L538,602 L417,725 L417,835 L637,1071 L856,861 L856,747 L706,602 L920,395 L920,150 Z M431,752 L632,961 L628,1040 L433,833 Z M535,625 L539,695 L576,728 L695,615 L837,751 L642,947 L433,730 Z M587,513 L682,603 L590,695 Z M904,175 L905,388 L707,580 L693,589 L588,491 Z M899,156 L573,483 L558,471 L604,420 L876,150 L887,146 Z M469,15 L316,159 L317,199 L140,23 L14,145 L15,805 L282,1076 L396,964 L395,315 L403,318 L469,388 L612,246 L612,168 Z M596,195 L598,240 L477,360 L474,318 Z M30,164 L273,410 L270,1044 L31,799 Z M139,43 L381,290 L281,394 L34,145 Z M468,35 L596,174 L467,302 L337,162 Z";

/**
 * Four projects, full screen. On entry the first project is seen through the
 * AIS mark and the camera flies into it; projects then change every 6 s (or on
 * hover/click of a tab) with a storey-by-storey wipe.
 */
export default function Portfolio({ data }: { data: PortfolioData }) {
  const portRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const baseImgRef = useRef<HTMLImageElement>(null);
  const shRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<SVGSVGElement>(null);
  const maskGroupRef = useRef<SVGGElement>(null);
  const lineGroupRef = useRef<SVGGElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<HTMLButtonElement[]>([]);
  const api = useRef<{ show: (i: number) => void; hover: (on: boolean) => void } | null>(null);

  useEffect(() => {
    const projects = data.projects;
    const port = portRef.current!;
    const pstage = stageRef.current!;
    const pbase = baseRef.current!;
    const psh = shRef.current!;
    const nm = nameRef.current!;
    const mt = metaRef.current!;
    const tabs = tabRefs.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
      return t;
    };

    let pi = -1,
      ptimer: ReturnType<typeof setTimeout> | undefined,
      swapTimer: ReturnType<typeof setTimeout> | undefined,
      pvis = false,
      phover = false;

    projects.forEach((p) => {
      new Image().src = p.image;
    });

    // One storey slice (kept as a list so the wipe can be split into floors).
    const NSL = 1;
    psh.replaceChildren();
    for (let k = 0; k < NSL; k++) {
      const s = document.createElement("div");
      s.className = "sl";
      s.style.setProperty("--k", String(k));
      s.style.bottom = (k * 100) / NSL + "%";
      s.style.height = 100 / NSL + 0.1 + "%";
      psh.appendChild(s);
    }

    const setCaption = (i: number) => {
      const p = projects[i];
      const span = document.createElement("span");
      [...p.name].forEach((c, k) => {
        const el = document.createElement("i");
        el.setAttribute("aria-hidden", "true");
        el.style.setProperty("--i", String(k));
        el.textContent = c === " " ? " " : c;
        span.appendChild(el);
      });
      nm.setAttribute("aria-label", p.name);
      nm.replaceChildren(span);
      const loc = document.createElement("span");
      loc.textContent = p.location;
      mt.replaceChildren(loc);
    };

    function schedule() {
      if (ptimer) clearTimeout(ptimer);
      const on = tabs[pi];
      if (on) {
        on.classList.toggle("paused", phover || !pvis);
        if (!phover && pvis) {
          // Restart the progress bar.
          on.classList.remove("on");
          void on.offsetWidth;
          on.classList.add("on");
        }
      }
      if (!pvis || phover || reduce) return;
      ptimer = later(() => show((pi + 1) % projects.length), AUTOPLAY_MS);
    }

    function show(i: number) {
      if (i === pi) return;
      const first = pi < 0;
      pi = i;
      const p = projects[i];
      tabs.forEach((t, k) => {
        t.classList.toggle("on", k === i);
        t.classList.remove("paused");
      });

      nm.classList.add("out");
      mt.classList.add("out");
      later(
        () => {
          setCaption(i);
          nm.classList.remove("out");
          mt.classList.remove("out");
          nm.classList.add("pre");
          mt.classList.add("pre");
          void nm.offsetWidth;
          requestAnimationFrame(() => {
            nm.classList.remove("pre");
            mt.classList.remove("pre");
          });
        },
        first ? 0 : 480,
      );

      if (first) {
        baseImgRef.current!.src = p.image;
        requestAnimationFrame(() => pbase.classList.add("zoom"));
        schedule();
        return;
      }

      const W = psh.clientWidth,
        H = psh.clientHeight;
      const img = new Image();
      img.src = p.image;
      const fit = (im: HTMLImageElement, sc: number) => {
        const k = Math.max(W / im.naturalWidth, H / im.naturalHeight) * sc;
        const w = im.naturalWidth * k,
          h = im.naturalHeight * k;
        return { w, h, ox: (W - w) / 2, oy: (H - h) / 2 };
      };
      const setPos = () => {
        if (pi !== i) return;
        const B = fit(img, 1.03);
        const sh = H / NSL;
        [...psh.children].forEach((node, k) => {
          const sl = node as HTMLElement;
          const top = H - (k + 1) * sh;
          sl.style.backgroundImage = `url(${p.image})`;
          sl.style.backgroundSize = `${B.w}px ${B.h}px`;
          sl.style.backgroundPosition = `${B.ox}px ${B.oy - top}px`;
        });
        psh.classList.remove("go");
        void psh.offsetWidth;
        psh.classList.add("go");
        pstage.classList.add("flip");
        if (swapTimer) clearTimeout(swapTimer);
        swapTimer = later(() => {
          // Swap the base image under the finished wipe, then reset.
          const bi = baseImgRef.current!;
          bi.style.transition = "none";
          pbase.classList.remove("zoom");
          bi.src = p.image;
          pbase.style.transition = "none";
          pstage.classList.remove("flip");
          void bi.offsetWidth;
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              psh.classList.remove("go");
              bi.style.transition = "";
              pbase.style.transition = "";
              pbase.classList.add("zoom");
            }),
          );
        }, STOREY_MS);
      };
      if (img.complete && img.naturalWidth) setPos();
      else img.onload = setPos;
      schedule();
    }

    api.current = {
      show,
      hover: (on) => {
        phover = on;
        if (!on) schedule();
      },
    };

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          pvis = e.isIntersecting;
          schedule();
        }),
      { threshold: 0.4 },
    );
    io.observe(port);
    show(0);

    // Scroll-driven entry through the AIS mark.
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const r = port.getBoundingClientRect();
      const vh = innerHeight,
        W = port.clientWidth,
        H = port.clientHeight;
      if (r.top > vh || r.bottom < 0) return;
      const t = clamp(1 - r.top / vh, 0, 1),
        e = ease(t);
      const z = seg(t, 0.25, 1),
        ez = z < 0.5 ? 2 * z * z : 1 - Math.pow(-2 * z + 2, 2) / 2;
      const vis = Math.min(H, vh - Math.max(0, r.top));
      const cy = Math.max(0, -r.top) + vis / 2; // centre of the visible part
      const s0 = (vis * 0.62) / 1060,
        s1 = s0 * 60;
      const sc = s0 * Math.pow(s1 / s0, ez);
      const ax = lerp(467, 150, ez),
        ay = lerp(545, 610, ez);
      const tf = `translate(${W / 2},${cy}) scale(${sc}) translate(${-ax},${-ay})`;
      maskGroupRef.current!.setAttribute("transform", tf);
      lineGroupRef.current!.setAttribute("transform", tf);
      lineGroupRef.current!.style.opacity = String(1 - seg(z, 0.15, 0.45));
      portalRef.current!.style.display = t >= 0.995 ? "none" : "block";
      pbase.style.transform = psh.style.transform = `scale(${lerp(1.35, 1, e)})`;
      pbase.style.filter = `grayscale(${1 - ease(seg(t, 0.4, 0.95))}) brightness(${lerp(0.8, 1, e)})`;
      pstage.style.transform = `translateY(${-Math.max(0, r.top) * 0.5}px)`;
      pstage.style.clipPath = "none";
      port.classList.toggle("in2", t > 0.85);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      timers.forEach(clearTimeout);
      api.current = null;
    };
  }, [data.projects]);

  return (
    <section id="portfolio" ref={portRef}>
      <div className="pstage" ref={stageRef}>
        <div className="base" ref={baseRef}>
          {/* eslint-disable-next-line @next/next/no-img-element -- source swapped imperatively mid-transition */}
          <img ref={baseImgRef} alt="" />
        </div>
        <div className="sh" ref={shRef} />
        <div className="gridov" />
      </div>
      <div className="pshade" />
      <svg className="portal" ref={portalRef} aria-hidden="true">
        <defs>
          <mask id="pmask" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="100%" height="100%" fill="#fff" />
            <g ref={maskGroupRef}>
              <path d={MARK_MASK} fill="#000" />
            </g>
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="#1E1E1E" mask="url(#pmask)" />
        <g ref={lineGroupRef}>
          <path d={MARK_LINES} fillRule="evenodd" className="pmk" />
        </g>
      </svg>
      <div className="ptop">
        <div>
          <div className="k">{data.tag}</div>
          <h2 className="disp">{data.title}</h2>
        </div>
        <a className="lnk" href={data.allProjects.href}>
          {data.allProjects.text}
        </a>
      </div>
      <div className="pcap">
        <div>
          <h3 ref={nameRef}>
            <span />
          </h3>
          <div className="meta" ref={metaRef} />
        </div>
        <a className="popen" href={data.openProject.href}>
          {data.openProject.text}
        </a>
      </div>
      <div className="ptabs">
        {data.projects.map((p, i) => (
          <button
            key={p.name}
            type="button"
            className="ptab"
            ref={(el) => {
              if (el) tabRefs.current[i] = el;
            }}
            onMouseEnter={() => {
              api.current?.hover(true);
              api.current?.show(i);
            }}
            onMouseLeave={() => api.current?.hover(false)}
            onClick={() => api.current?.show(i)}
          >
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <span className="t">{p.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
