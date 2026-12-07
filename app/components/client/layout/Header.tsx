"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heroState } from "@/lib/heroState";
import { contactLinks, logo, navLinks, studioAddress } from "./data";
import "@/app/styles/header.css";

/**
 * Fixed header with a full-screen menu. The logo and burger switch to their
 * light versions over dark sections, and the header slides away while
 * scrolling down past the hero.
 *
 * Classes on the header (`pre`, `light`, `hide`) are managed imperatively —
 * the intro removes `pre` — so `className` below must stay a static string.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const hdrRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.classList.toggle("menu", open);
  }, [open]);

  useEffect(() => {
    const hdr = hdrRef.current!;
    let lastY = 0;
    let raf = 0;
    const overlaps = (el: Element | null) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top < 60 && r.bottom > 60;
    };
    const tick = () => {
      const hero = document.getElementById("hero");
      const studio = document.getElementById("studio");
      const y = window.scrollY;
      const hr = hero?.getBoundingClientRect();
      const overDarkHero = !!hr && hr.bottom > 60 && heroState.v > 2.4 && (studio?.getBoundingClientRect().top ?? 0) > 60;
      const dark =
        overDarkHero || overlaps(document.getElementById("portfolio")) || overlaps(document.getElementById("contact"));
      hdr.classList.toggle("light", dark);
      const pastHero = !hr || hr.bottom < 0;
      if (y > lastY + 6 && pastHero) hdr.classList.add("hide");
      else if (y < lastY - 6) hdr.classList.remove("hide");
      lastY = y;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <header className="hdr pre" id="hdr" ref={hdrRef}>
        <a className="brand" href="#hero" id="brand" aria-label="Atelier Imad Syed — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lgD" src={logo.dark} alt={logo.alt} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lgL" src={logo.light} alt="" />
        </a>
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="mnu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="bars">
            <i />
            <i />
          </span>
        </button>
      </header>

      <nav className="mnu" id="mnu" aria-label="Primary" inert={!open}>
        <ol>
          {navLinks.map((l, i) => (
            <li key={l.label}>
              <a href={l.href} style={{ "--d": i } as CSSProperties} onClick={() => setOpen(false)}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <div className="side">
          <div>
            <div className="k">Studio</div>
            {studioAddress.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </div>
          <div>
            <div className="k">Contact</div>
            {contactLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
