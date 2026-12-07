"use client";

import { useSyncExternalStore } from "react";

/** Whether the logo intro has finished. The hero waits for it before drawing. */
let done = false;
const listeners = new Set<() => void>();

export const isIntroDone = () => done;

export function setIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const useIntroDone = () => useSyncExternalStore(subscribe, isIntroDone, () => false);
