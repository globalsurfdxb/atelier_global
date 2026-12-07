"use client";

import { useSyncExternalStore } from "react";

type Listener = () => void;

let introActive = false;
const listeners = new Set<Listener>();
const replayListeners = new Set<Listener>();

export function isIntroActive() {
  return introActive;
}

export function setIntroActive(active: boolean) {
  if (introActive === active) return;
  introActive = active;
  listeners.forEach((listener) => listener());
}

export function replayIntro() {
  replayListeners.forEach((listener) => listener());
}

export function onIntroReplay(listener: Listener) {
  replayListeners.add(listener);
  return () => {
    replayListeners.delete(listener);
  };
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useIntroComplete() {
  return useSyncExternalStore(
    subscribe,
    () => !introActive,
    () => false,
  );
}
