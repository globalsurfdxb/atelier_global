"use client";

import { useEffect, useState, type RefObject } from "react";
import type { BlurMode } from "@/app/components/client/animations/blurReveal";

export function useBlurInView(ref: RefObject<Element | null>, rootMargin = "0px 0px -15% 0px") {
  const [mode, setMode] = useState<BlurMode>("off");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setMode((current) => {
            if (entry.isIntersecting) return "on";
            return current === "on" ? "hide" : current;
          });
        });
      },
      { threshold: 0, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return mode;
}
