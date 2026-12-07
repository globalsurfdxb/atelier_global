"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { contactLinks, logo, navLinks } from "./data";
import { replayIntro } from "@/app/hooks/useIntroComplete";

const menuButtonClass =
  "group inline-flex items-center justify-center size-10 p-0 border-0 bg-transparent text-inherit cursor-pointer";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (menuOpen && !wasOpen.current) closeRef.current?.focus();
    if (!menuOpen && wasOpen.current) burgerRef.current?.focus();
    wasOpen.current = menuOpen;
  }, [menuOpen]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo(0, 0);
    replayIntro();
  };

  return (
    <div className="sticky top-0 z-60 h-0">
      <div
        onKeyDown={(e) => e.key === "Escape" && setMenuOpen(false)}
        className="absolute top-6 left-1/2 -translate-x-1/2 w-[min(360px,calc(100%-32px))]"
      >
        {!menuOpen && (
          <div className="h-14 flex items-center justify-between pl-4 pr-2 text-primary border border-secondary/16 rounded-[4px] bg-white/80">
            <a href="#top" aria-label="Atelier Imad Syed — home" onClick={handleLogoClick} className="block">
              <Image data-nav-logo src={logo.dark} alt={logo.alt} width={150} height={28} priority className="block h-7 w-auto" />
            </a>
            <button
              ref={burgerRef}
              type="button"
              className={menuButtonClass}
              aria-label="Open menu"
              aria-expanded="false"
              aria-controls="site-menu"
              onClick={() => setMenuOpen(true)}
            >
              <svg width="24" height="10" viewBox="0 0 24 10" fill="none" aria-hidden="true">
                <line x1="0" y1="1" x2="24" y2="1" stroke="currentColor" strokeWidth="1.5" />
                <line
                  x1="0"
                  y1="9"
                  x2="24"
                  y2="9"
                  strokeWidth="1.5"
                  className="stroke-accent origin-right transform-fill transition-transform duration-500 ease-design group-hover:scale-x-55"
                />
              </svg>
            </button>
          </div>
        )}

        {menuOpen && (
          <div className="bg-primary text-white rounded-[4px] overflow-clip">
            <div className="h-14 flex items-center justify-between pl-4 pr-2">
              <a href="#top" aria-label="Atelier Imad Syed — home" onClick={() => setMenuOpen(false)} className="block">
                <Image src={logo.light} alt={logo.alt} width={150} height={28} className="block h-7 w-auto" />
              </a>
              <button
                ref={closeRef}
                type="button"
                className={menuButtonClass}
                aria-label="Close menu"
                aria-expanded="true"
                aria-controls="site-menu"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <line x1="3" y1="3" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="17" y1="3" x2="3" y2="17" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
            <nav id="site-menu" aria-label="Primary" className="pt-4 px-4 pb-6 border-t border-secondary motion-safe:animate-menu-panel">
              <ol className="list-none m-0 p-0 flex flex-col">
                {navLinks.map((item, index) => (
                  <li key={item.label} className="motion-safe:animate-menu-item" style={{ animationDelay: `${80 + index * 60}ms` }}>
                    <a href={item.href} onClick={() => setMenuOpen(false)} className="link-underline menu-link inline-block">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
              <div
                className="mt-10 flex flex-col items-start gap-0.5 text-12 leading-4 tracking-[-0.02em] text-white motion-safe:animate-menu-item"
                style={{ animationDelay: "340ms" }}
              >
                {contactLinks.map((item) => (
                  <a key={item.href} href={item.href} className="link-underline">
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
