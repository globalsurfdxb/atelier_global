"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { logoMarkSvg, logoNameSvg } from "../art/logo";
import { useLenis } from "../layout/LenisProvider";
import "@/app/styles/intro.css";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const SLATS = Array.from({ length: 12 }, (_, k) => k);

/**
 * Logo intro (≈3 s): the four blocks of the mark fly in and lock together, the
 * wordmark rises, then the whole logo shrinks into the header while the paper
 * slats lift away. Ends by adding `ready` to <body>, which starts the hero.
 */
export default function IntroLoader() {
  const [done, setDone] = useState(false);
  const lgRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<SVGSVGElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const { lock, unlock } = useLenis();

  useEffect(() => {
    let cancelled = false;
    const lg = lgRef.current!;
    const loader = loaderRef.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = async (ms: number) => {
      await sleep(ms);
      if (cancelled) throw new Error("cancelled");
    };

    async function run() {
      lock();
      // IMAD SYED letters start a little spread out.
      const nb = [...lg.querySelectorAll<SVGGElement>(".name .b")];
      const bx = nb.map((g) => g.getBBox());
      if (bx.length) {
        const last = bx[bx.length - 1];
        const cx = (bx[0].x + last.x + last.width) / 2;
        nb.forEach((g, i) => g.style.setProperty("--dx", (bx[i].x + bx[i].width / 2 - cx) * 0.5 + "px"));
      }

      if (reduce) lg.classList.add("in", "word");
      else {
        await wait(100);
        lg.classList.add("in");
        await wait(1150);
        lg.classList.add("locked2");
        await wait(80);
        lg.classList.add("word");
        await wait(750);
      }

      const hdr = document.getElementById("hdr");
      const brand = document.getElementById("brand");
      hdr?.classList.remove("pre");
      if (hdr) hdr.style.opacity = "0";
      if (brand && markRef.current) {
        const a = lg.getBoundingClientRect();
        const b = brand.getBoundingClientRect();
        const s = b.height / markRef.current.getBoundingClientRect().height;
        lg.style.transition = "transform .7s cubic-bezier(.7,0,.2,1)";
        lg.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${s})`;
      }
      loader.classList.add("go");
      await wait(700);
      if (hdr) {
        hdr.style.transition = "opacity .3s";
        hdr.style.opacity = "1";
      }
      await wait(200);
      setDone(true);
      unlock();
      document.body.classList.add("ready");
    }

    run().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [lock, unlock]);

  if (done) return null;

  return (
    <div id="loader" ref={loaderRef}>
      <div className="slats">
        {SLATS.map((k) => (
          <i key={k} style={{ "--k": k } as CSSProperties} />
        ))}
      </div>
      <div className="lg" ref={lgRef}>
        <svg
          ref={markRef}
          viewBox="0 0 930 1090"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: logoMarkSvg }}
        />
        <svg
          className="name"
          viewBox="-20 -20 4591 974"
          aria-label="Atelier Imad Syed"
          dangerouslySetInnerHTML={{ __html: logoNameSvg }}
        />
      </div>
    </div>
  );
}
