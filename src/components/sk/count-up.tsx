"use client";

import { useEffect, useRef, useState } from "react";

/** Counts a figure up from zero the first time it scrolls into view. Keeps any sign prefix. */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^([+−-]?)(\d+(?:\.\d+)?)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const [, sign, num] = m;
    const target = parseFloat(num);
    const dec = num.includes(".") ? num.split(".")[1].length : 0;
    let raf = 0;
    setShown(sign + (0).toFixed(dec));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        const eased = 1 - Math.pow(1 - k, 3);
        setShown(sign + (target * eased).toFixed(dec));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden>{shown}</span>
    </span>
  );
}
