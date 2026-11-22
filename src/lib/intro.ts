/**
 * Skald's loader marks <html data-sk-intro="go"> and fires "sk:lift" as it lifts
 * (components/sk/signals.ts). The React Bits ports wait on this, as on Abhishta.
 */
export const INTRO_DONE = "sk:lift";

export function whenIntroDone(cb: () => void): () => void {
  if (typeof document === "undefined") return () => {};
  if (document.documentElement.dataset.skIntro === "go") {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(INTRO_DONE, handler, { once: true });
  return () => window.removeEventListener(INTRO_DONE, handler);
}
