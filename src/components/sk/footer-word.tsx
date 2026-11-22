"use client";

import { useEffect, useRef, useState } from "react";

/** The giant wordmark: rises letter by letter only once the whole word is in view. */
export function FooterWord() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.95 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <p ref={ref} className="sk-footer__word" data-in={inView || undefined} aria-hidden>
      {"SKALD".split("").map((c, i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties}>
          {c}
        </span>
      ))}
    </p>
  );
}
