"use client";

import { useEffect } from "react";

/** For long reading pages (legal): turns off touch snapping while mounted. Desktop has no [data-snap] there, so it scrolls freely. */
export function FreeScroll() {
  useEffect(() => {
    document.documentElement.dataset.free = "";
    return () => {
      delete document.documentElement.dataset.free;
    };
  }, []);
  return null;
}
