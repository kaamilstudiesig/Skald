"use client";

import { useSyncExternalStore } from "react";

// Intro: flips once, when the loader starts to lift (or straight away if skipped).
const LIFT_EVENT = "sk:lift";

export function signalLift() {
  document.documentElement.dataset.skIntro = "go";
  try {
    sessionStorage.setItem("sk-intro", "1");
  } catch {}
  window.dispatchEvent(new Event(LIFT_EVENT));
}

const introLive = () => document.documentElement.dataset.skIntro === "go";
const subscribeIntro = (cb: () => void) => {
  window.addEventListener(LIFT_EVENT, cb);
  return () => window.removeEventListener(LIFT_EVENT, cb);
};

export function useIntroLive() {
  return useSyncExternalStore(subscribeIntro, introLive, () => false);
}

export function useMedia(query: string, serverValue = false) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}
