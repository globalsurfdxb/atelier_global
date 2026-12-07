"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { heroState } from "@/lib/heroState";
import SectionLabel from "@/app/components/client/common/SectionLabel";
import { contactLinks, logo, navLinks, studioAddress } from "./data";

/** True when the element sits under the header bar. */
const underHeader = (id: string) => {
  const r = document.getElementById(id)?.getBoundingClientRect();
  return !!r && r.top < 60 && r.bottom > 60;
};

/**
 * Fixed header with a full-screen menu. Over dark sections the logo and burger
 * switch to light; the bar slides away while scrolling down past the hero.
 *
 * Scroll state lives in data attributes set per frame (`data-light`,
 * `data-hidden`); `data-pre` keeps it hidden until the intro removes it.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const hdrRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hdr = hdrRef.current!;
    let lastY = 0;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      const hero = document.getElementById("hero")?.getBoundingClientRect();
      const studioTop = document.getElementById("studio")?.getBoundingClientRect().top ?? 0;
      const overDarkHero = !!hero && hero.bottom > 60 && heroState.v > 2.4 && studioTop > 60;
      hdr.toggleAttribute("data-light", overDarkHero || underHeader("portfolio") || underHeader("contact"));

      const pastHero = !hero || hero.bottom < 0;
      if (y > lastY + 6 && pastHero) hdr.setAttribute("data-hidden", "");
      else if (y < lastY - 6) hdr.removeAttribute("data-hidden");
      lastY = y;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <header
        id="hdr"
        ref={hdrRef}
        data-pre=""
        className={cn(
          "group/hdr fixed inset-x-0 top-0 z-60 flex items-center justify-between px-pad py-5 transition-transform duration-600 ease-smooth data-hidden:-translate-y-[110%] data-pre:invisible",
          open && "data-hidden:translate-y-0",
        )}
      >
        <a id="brand" href="#hero" aria-label="Atelier Imad Syed — home" className="relative block h-[30px] w-[160px]">
          <Image
            src={logo.dark}
            alt={logo.alt}
            fill
            priority
            className={cn("object-contain object-left group-data-light/hdr:hidden", open && "hidden")}
          />
          <Image
            src={logo.light}
            alt=""
            fill
            className={cn("hidden object-contain object-left group-data-light/hdr:block", open && "block")}
          />
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mnu"
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "group/burger caps flex cursor-pointer items-center gap-3.5 py-2 tracking-[0.24em] text-ink group-data-light/hdr:text-white",
            open && "text-white",
          )}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="relative h-3 w-[30px]">
            <i
              className={cn(
                "absolute left-0 h-[1.5px] w-[30px] bg-current transition-all duration-500 ease-smooth",
                open ? "top-[5px] rotate-45" : "top-0",
              )}
            />
            <i
              className={cn(
                "absolute left-0 h-[1.5px] transition-all duration-500 ease-smooth",
                open ? "top-[5px] w-[30px] -rotate-45 bg-current" : "top-2.5 w-5 bg-terra group-hover/burger:w-[30px]",
              )}
            />
          </span>
        </button>
      </header>

      <nav
        id="mnu"
        aria-label="Primary"
        inert={!open}
        className={cn(
          "fixed inset-0 z-55 grid grid-cols-1 bg-night px-pad pt-[clamp(110px,15vh,150px)] pb-12 text-white transition-[clip-path] duration-900 ease-in-out-quart lg:grid-cols-[1.3fr_1fr]",
          open ? "pointer-events-auto [clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <ol>
          {navLinks.map((link, i) => (
            <li key={link.label} className="overflow-hidden border-b border-[#333]">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${0.3 + i * 0.06}s` : "0s" }}
                className={cn(
                  "font-display flex items-baseline gap-[22px] py-3.5 text-64 leading-[1.1] transition-[transform,color] duration-800 ease-smooth hover:text-terra-light",
                  open ? "translate-y-0" : "translate-y-[110%]",
                )}
              >
                <small className="font-body text-[11px] font-medium tracking-[0.2em] text-taupe">
                  {String(i + 1).padStart(2, "0")}
                </small>
                {link.label}
              </a>
            </li>
          ))}
        </ol>

        <div
          className={cn(
            "flex flex-col gap-[22px] self-end justify-self-start text-[14px] leading-[1.6] text-mist transition-opacity duration-600 lg:justify-self-end",
            open ? "opacity-100 delay-700" : "opacity-0",
          )}
        >
          <div>
            <SectionLabel title="Studio" className="text-terra-light" />
            {studioAddress.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div>
            <SectionLabel title="Contact" className="text-terra-light" />
            {contactLinks.map((link) => (
              <a key={link.href} href={link.href} className="block">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
