"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";

type LenisContextType = {
  scrollTo: (target: number | string | HTMLElement, options?: Parameters<Lenis["scrollTo"]>[1]) => void;
  lock: () => void;
  unlock: () => void;
};

const LenisContext = createContext<LenisContextType>({
  scrollTo: () => {},
  lock: () => {},
  unlock: () => {},
});

export const useLenis = () => useContext(LenisContext);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockedRef = useRef(false);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true, anchors: { immediate: true } });
    lenisRef.current = lenis;
    if (lockedRef.current) lenis.stop();
    if (!window.location.hash) lenis.scrollTo(0, { immediate: true });

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback<LenisContextType["scrollTo"]>((target, options) => {
    if (lenisRef.current) lenisRef.current.scrollTo(target, options);
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  }, []);

  const lock = useCallback(() => {
    lockedRef.current = true;
    lenisRef.current?.stop();
  }, []);

  const unlock = useCallback(() => {
    lockedRef.current = false;
    lenisRef.current?.start();
  }, []);

  const value = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}
