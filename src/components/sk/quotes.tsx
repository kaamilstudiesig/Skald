"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Sample } from "./sample";

type Q = { text: string; name: string; role: string; client: string; sample: boolean };

/** One quote at a time, moved by the reader (arrows, dots, swipe, arrow keys). Never auto-advances. */
export function Quotes({ items }: { items: Q[] }) {
  const [i, setI] = useState(0);
  const start = useRef<number | null>(null);
  const go = (n: number) => setI((n + items.length) % items.length);

  return (
    <div
      className="sk-quotes"
      role="region"
      aria-roledescription="carousel"
      aria-label="What clients say"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
      onPointerDown={(e) => (start.current = e.clientX)}
      onPointerUp={(e) => {
        if (start.current === null) return;
        const dx = e.clientX - start.current;
        start.current = null;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      }}
      style={{ touchAction: "pan-y" }}
    >
      <div className="sk-quote-stage">
        {items.map((q, n) => (
          <figure
            key={q.client}
            className="sk-quote"
            aria-hidden={n !== i}
            style={{ opacity: n === i ? 1 : 0, translate: n === i ? "0 0" : "0 12px", transition: "opacity .5s, translate .6s cubic-bezier(.22,1,.36,1)", pointerEvents: n === i ? "auto" : "none" }}
          >
            <blockquote className="sk-quote__text">{q.text}</blockquote>
            <figcaption className="sk-quote__by">
              <strong>{q.name}</strong>
              <span>{q.role}</span>
              <Sample show={q.sample} />
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="sk-carousel__controls">
        <div className="sk-dots">
          {items.map((q, n) => (
            <button key={q.client} type="button" className="sk-dot" aria-label={`Quote ${n + 1} of ${items.length}`} aria-current={n === i} onClick={() => go(n)}>
              <span />
            </button>
          ))}
        </div>
        <div className="sk-arrows">
          <button type="button" className="sk-arrow" aria-label="Previous quote" onClick={() => go(i - 1)}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" className="sk-arrow" aria-label="Next quote" onClick={() => go(i + 1)}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
