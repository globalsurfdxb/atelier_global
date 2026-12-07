"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type LenisContextType = {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: Parameters<Lenis["scrollTo"]>[1],
  ) => void;
  lock: () => void;
  unlock: () => void;
  resize: () => void;
  onScroll: (listener: () => void) => () => void;
};

const LenisContext = createContext<LenisContextType>({
  scrollTo: () => {},
  lock: () => {},
  unlock: () => {},
  resize: () => {},
  onScroll: () => () => {},
});

export const useLenis = () => useContext(LenisContext);

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockedRef = useRef(false);
  const scrollListeners = useRef(new Set<() => void>());
  const pathname = usePathname();

useEffect(() => { 
  const lenis = new Lenis({ lerp: 0.1, anchors: { immediate: true } });
  lenisRef.current = lenis;

  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  lenis.on("scroll", ScrollTrigger.update);
  const emitScroll = () => scrollListeners.current.forEach((listener) => listener());
  lenis.on("scroll", emitScroll);

  if (lockedRef.current) {
    document.documentElement.style.overflow = "hidden";
    lenis.stop();
  } else {
    document.documentElement.style.overflow = "";
  }

  const failsafe = setTimeout(() => {
    if (lenis.isStopped) {
      console.warn("Lenis failsafe: force-unlocking stuck scroll");
      lockedRef.current = false;
      document.documentElement.style.overflow = "";
      lenis.start();
    }
  }, 5000);

  let resizeRaf: number;
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
  });
  ro.observe(document.body);

  return () => {
    ro.disconnect();
    cancelAnimationFrame(resizeRaf);
    clearTimeout(failsafe);
    gsap.ticker.remove(raf);
    lenis.off("scroll", ScrollTrigger.update);
    lenis.off("scroll", emitScroll);
    lenis.destroy();
    lenisRef.current = null;
  };
}, []);


  useEffect(() => {
  if (!lenisRef.current) return;

  const hash = window.location.hash;

  if (!hash) {
    lenisRef.current.scrollTo(0, { immediate: true });
  }

  const t = setTimeout(() => {
    lenisRef.current?.resize();
    ScrollTrigger.refresh();

    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        lenisRef.current?.scrollTo(el, { offset: 0, immediate: true });
      }
    }
  }, 300);

  return () => clearTimeout(t);
}, [pathname]);

  const scrollTo = useCallback<LenisContextType["scrollTo"]>(
    (target, options) => {
      lenisRef.current?.scrollTo(target, options);
    },
    [],
  );

  const lock = useCallback(() => {
    lockedRef.current = true;
    lenisRef.current?.stop();
  }, []);

  const unlock = useCallback(() => {
    lockedRef.current = false;
    document.documentElement.style.overflow = "";
    lenisRef.current?.start();
  }, []);

  const resize = useCallback(() => {
    lenisRef.current?.resize();
  }, []);

  const onScroll = useCallback<LenisContextType["onScroll"]>((listener) => {
    const listeners = scrollListeners.current;
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const value = useMemo(
    () => ({ scrollTo, lock, unlock, resize, onScroll }),
    [scrollTo, lock, unlock, resize, onScroll],
  );

  return (
    <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
  );
}
