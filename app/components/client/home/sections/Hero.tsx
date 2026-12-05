"use client";

import { useEffect, useRef } from "react";
import type { HeroData } from "../types";
import { heroFrameEdges, heroFrames } from "../data";
import RollButton from "../../common/RollButton";
import { isIntroActive } from "@/app/hooks/useIntroComplete";
import { canHover, prefersReducedMotion } from "@/lib/motion";
import { useLenis } from "../../layout/LenisProvider";

export default function Hero({ data }: { data: HeroData }) {
  const { onScroll: onLenisScroll } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const nav = navRef.current;
    if (!section || !canvas || !nav) return;

    const n = heroFrames.length;
    const { width: iw0, height: ih0 } = data.frameSize;
    const images: HTMLImageElement[] = new Array(n);
    const loaded: boolean[] = new Array(n).fill(false);

    let frame = 0;
    let target = 0;
    let drawn = -1;
    let frameRaf: number | null = null;
    let frameLast = 0;
    let navOn = false;
    let lagTimer: ReturnType<typeof setTimeout> | null = null;

    // menu tilt
    let tiltRaf: number | null = null;
    let tiltLast: number | null = null;
    let tiltX = 0;
    let tiltY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pointerIn = false;
    const hoverCapable = canHover();

    const layoutNav = () => {
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      if (!W || !H) return;
      const sc = Math.min(Math.max(W / iw0, H / ih0), (W / iw0) * 1.35);
      const dw = iw0 * sc;
      const dh = ih0 * sc;
      nav.style.left = `${((W - dw) / 2).toFixed(1)}px`;
      nav.style.top = `${((H - dh) / 2).toFixed(1)}px`;
      nav.style.width = `${dw.toFixed(1)}px`;
      nav.style.height = `${dh.toFixed(1)}px`;
      nav.style.setProperty("--s", sc.toFixed(4));
    };

    const draw = () => {
      const want = Math.max(0, Math.min(n - 1, Math.round(frame)));
      let f = -1;
      for (let d = 0; d < n; d++) {
        if (loaded[want - d]) {
          f = want - d;
          break;
        }
        if (loaded[want + d]) {
          f = want + d;
          break;
        }
      }
      if (f < 0) return;
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      if (!W || !H) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const pw = Math.round(W * dpr);
      const ph = Math.round(H * dpr);
      let resized = false;
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
        resized = true;
        layoutNav();
      }
      if (!resized && f === drawn) return;
      drawn = f;
      const img = images[f];
      const iw = img.naturalWidth || iw0;
      const ih = img.naturalHeight || ih0;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.imageSmoothingQuality = "high";
      const sc = Math.min(Math.max(pw / iw, ph / ih), (pw / iw) * 1.35);
      const dw = iw * sc;
      const dh = ih * sc;
      const dx = (pw - dw) / 2;
      const dy = (ph - dh) / 2;
      if (dh < ph) {
        const edge = heroFrameEdges[f] || ["#EEF1F4", "#EEF1F4"];
        ctx.fillStyle = edge[0];
        ctx.fillRect(0, 0, pw, Math.ceil(dy) + 2);
        ctx.fillStyle = edge[1];
        ctx.fillRect(0, Math.floor(dy + dh) - 2, pw, ph);
      }
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const tiltTick = (now: number) => {
      tiltRaf = null;
      const dt = tiltLast === null ? 0.016 : Math.min(0.05, Math.max(0, (now - tiltLast) / 1000));
      tiltLast = now;
      const live = navOn && pointerIn && !prefersReducedMotion() && data.navItems.length > 0;
      const tx = live ? pointerX : 0;
      const ty = live ? pointerY : 0;
      const k = 1 - Math.exp(-dt / 0.16);
      tiltX += (tx - tiltX) * k;
      tiltY += (ty - tiltY) * k;
      const settled = Math.abs(tx - tiltX) < 0.002 && Math.abs(ty - tiltY) < 0.002;
      if (settled) {
        tiltX = tx;
        tiltY = ty;
      }
      nav.style.transform =
        tiltX === 0 && tiltY === 0 ? "" : `rotateX(${(-tiltY * 4).toFixed(3)}deg) rotateY(${(tiltX * 6).toFixed(3)}deg)`;
      nav.style.setProperty("--hx", tiltX.toFixed(4));
      nav.style.setProperty("--hy", tiltY.toFixed(4));
      if (!settled) tiltRaf = requestAnimationFrame(tiltTick);
    };
    const kickTilt = () => {
      if (tiltRaf) return;
      tiltLast = null;
      tiltRaf = requestAnimationFrame(tiltTick);
    };

    const updateNav = () => {
      let on = navOn;
      if (!(section.offsetHeight > window.innerHeight * 1.5)) on = false;
      else if (!on && target >= n - 1.01 && frame >= n - 1.6) on = true;
      else if (on && target < n - 3) on = false;
      if (on !== navOn) {
        navOn = on;
        if (on) layoutNav();
        section.dataset.nav = on ? "on" : "off";
        kickTilt();
      }
    };

    const frameTick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - frameLast) / 1000));
      frameLast = now;
      const k = 1 - Math.exp(-dt / 0.09);
      frame += (target - frame) * k;
      if (Math.abs(target - frame) < 0.02) frame = target;
      draw();
      updateNav();
      frameRaf = frame !== target ? requestAnimationFrame(frameTick) : null;
    };

    const updateTarget = (snap: boolean) => {
      let progress = 0;
      if (section.offsetHeight > window.innerHeight * 1.5) {
        const r = section.getBoundingClientRect();
        const dist = section.offsetHeight - window.innerHeight;
        progress = Math.max(0, Math.min(1, -r.top / dist));
      }
      target = Math.min(1, progress / (280 / 580)) * (n - 1);
      if (snap || prefersReducedMotion()) {
        frame = target;
        draw();
        updateNav();
        return;
      }
      updateNav();
      if (!frameRaf) {
        frameLast = performance.now();
        frameRaf = requestAnimationFrame(frameTick);
      }
    };

    const order: number[] = [];
    const seen: Record<number, boolean> = {};
    const add = (i: number) => {
      if (i >= 0 && i < n && !seen[i]) {
        seen[i] = true;
        order.push(i);
      }
    };
    add(0);
    add(n - 1);
    for (let step = 32; step >= 1; step = step / 2) {
      for (let i = 0; i < n; i += step) add(i);
    }
    const load = (i: number) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        const done = () => {
          loaded[i] = true;
          if (drawn < 0 || Math.abs(i - Math.round(frame)) <= 2) {
            drawn = -2;
            draw();
          }
        };
        if (img.decode) img.decode().then(done, done);
        else done();
      };
      img.src = heroFrames[i];
      images[i] = img;
    };
    order.slice(0, 2).forEach(load);
    const loadRest = requestAnimationFrame(() => {
      if (isIntroActive()) {
        lagTimer = setTimeout(() => {
          lagTimer = null;
          order.slice(2).forEach(load);
        }, 2400);
      } else {
        order.slice(2).forEach(load);
      }
    });

    const onScroll = () => updateTarget(false);
    const onResize = () => {
      layoutNav();
      updateTarget(false);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion() || !data.navItems.length) return;
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (!hoverCapable) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerIn = true;
      if (navOn) kickTilt();
    };
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        pointerIn = false;
        kickTilt();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const offLenisScroll = onLenisScroll(onScroll);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mouseout", onMouseOut);
    layoutNav();
    updateTarget(true);

    return () => {
      window.removeEventListener("scroll", onScroll);
      offLenisScroll();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mouseout", onMouseOut);
      cancelAnimationFrame(loadRest);
      if (lagTimer) clearTimeout(lagTimer);
      if (frameRaf) cancelAnimationFrame(frameRaf);
      if (tiltRaf) cancelAnimationFrame(tiltRaf);
    };
  }, [data, onLenisScroll]);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="group/hero relative h-[clamp(640px,66.7vw,960px)] bg-hero-background text-primary scrub:h-[680vh]"
    >
      <div className="relative h-full overflow-clip perspective-[1400px] scrub:sticky scrub:top-0 scrub:h-screen">
        <canvas ref={canvasRef} role="img" aria-label={data.canvasLabel} className="absolute inset-0 block size-full" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-primary transition-opacity duration-900 ease-design group-data-[nav=on]/hero:opacity-40!"
          style={{ opacity: data.overlayOpacity }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-900 ease-design group-data-[nav=on]/hero:opacity-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(51,51,51,.32) 0%, rgba(51,51,51,.14) 45%, rgba(51,51,51,0) 62%), linear-gradient(0deg, rgba(51,51,51,.42) 0%, rgba(51,51,51,.26) 40%, rgba(51,51,51,0) 66%)",
          }}
        />

        <nav
          ref={navRef}
          aria-label="Explore the studio"
          className="hero-nav absolute left-0 top-0 size-full invisible pointer-events-none will-change-transform [transition:visibility_0s_linear_0.5s] group-data-[nav=on]/hero:visible group-data-[nav=on]/hero:delay-0"
        >
          <div className="absolute inset-0" aria-hidden="true">
            {data.navLines.map((line, i) => (
              <i
                key={i}
                className={`hero-nav-line is-${line.kind} ${line.origin === "from-right" ? "origin-right" : line.origin === "from-left" ? "origin-left" : ""}`}
                style={
                  {
                    "--d": line.step,
                    "--a": line.angle,
                    left: `${line.left}%`,
                    top: `${line.top}%`,
                    width: line.width !== undefined ? `${line.width}%` : undefined,
                    height: line.height !== undefined ? `${line.height}%` : undefined,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
          {data.navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`group/item ${item.labelSide} absolute size-0 text-white pointer-events-auto focus-visible:outline-none`}
              style={{ "--d": item.step, left: `${item.left}%`, top: `${item.top}%` } as React.CSSProperties}
            >
              <span
                aria-hidden="true"
                className="hero-nav-dot group-hover/item:bg-accent group-hover/item:border-accent group-focus-visible/item:bg-accent group-focus-visible/item:border-accent"
              />
              <span className="hero-nav-label underline-offset-4 group-focus-visible/item:underline">{item.label}</span>
            </a>
          ))}
        </nav>

        <div
          className="absolute inset-x-0 top-[clamp(150px,20vw,288px)] pr-page pl-[clamp(20px,3.3vw,48px)] text-white transition-[opacity,translate] duration-900 ease-design group-data-[nav=on]/hero:opacity-0 group-data-[nav=on]/hero:-translate-y-3.5 group-data-[nav=on]/hero:pointer-events-none"
        >
          <h1 className="hero-title m-0 text-white">
            {data.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <div className="mt-20 ml-[72.5%] w-[200px] flex flex-col items-start gap-16 max-lg:ml-[50%] max-sm:ml-0 max-sm:w-auto max-sm:max-w-[320px]">
            <p className="text-description m-0 text-white">{data.tagline}</p>
            <RollButton text={data.cta.text} link={data.cta.link} variant="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
