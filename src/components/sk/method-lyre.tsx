"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Step = { name: string; body: string };
type Wave = { amp: number; x: number; t0: number; f: number };

const W = 1000; // svg user units across
const MID = 20; // resting line in the 40-unit tall svg

/**
 * The process as a lyre: every step sits on a copper string. Sweeping the pointer across
 * a string plucks it (a damped vibration from the point it was crossed); tapping a row
 * plucks it on touch. It strums once when the section first comes into view.
 */
export function MethodLyre({ steps }: { steps: Step[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const waves = useRef<(Wave | null)[]>([]);
  const raf = useRef(0);
  const lastY = useRef<number | null>(null);
  const reduce = useRef(false);
  const [hot, setHot] = useState<number | null>(null);
  const tick = useRef<FrameRequestCallback>(() => {});

  // Animation frame: draws every vibrating string, stops when all are still.
  useEffect(() => {
    tick.current = () => {
      const now = performance.now();
      let alive = false;
      waves.current.forEach((w, i) => {
        const p = paths.current[i];
        if (!p || !w) return;
        const t = (now - w.t0) / 1000;
        const env = w.amp * Math.exp(-t / 0.55);
        if (Math.abs(env) < 0.08) {
          waves.current[i] = null;
          p.setAttribute("d", `M0 ${MID} L${W} ${MID}`);
          return;
        }
        alive = true;
        const a = env * Math.cos(2 * Math.PI * w.f * t);
        p.setAttribute("d", `M0 ${MID} Q${(w.x * W).toFixed(1)} ${(MID + 2 * a).toFixed(2)} ${W} ${MID}`);
      });
      raf.current = alive ? requestAnimationFrame(tick.current) : 0;
    };
  }, []);

  const pluck = useCallback(
    (i: number, x: number, strength = 1) => {
      if (reduce.current) return;
      waves.current[i] = { amp: 11 * Math.min(1.4, Math.max(0.45, strength)), x: Math.min(0.92, Math.max(0.08, x)), t0: performance.now(), f: 5.5 + i * 0.6 };
      if (!raf.current) raf.current = requestAnimationFrame(tick.current);
    },
    [],
  );

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = listRef.current;
    if (!el || reduce.current) return;
    // One strum when the lyre first comes into view.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        steps.forEach((_, i) => window.setTimeout(() => pluck(i, 0.3 + i * 0.07, 0.7), 300 + i * 110));
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [pluck, steps]);

  // Pluck any string whose line the pointer crossed since the last move.
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const list = listRef.current;
    if (!list) return;
    const box = list.getBoundingClientRect();
    const y = e.clientY;
    const prev = lastY.current;
    lastY.current = y;
    if (prev === null) return;
    const x = (e.clientX - box.left) / box.width;
    paths.current.forEach((p, i) => {
      if (!p) return;
      const r = p.ownerSVGElement!.getBoundingClientRect();
      const line = r.top + r.height / 2;
      if ((prev - line) * (y - line) < 0) pluck(i, x, Math.abs(y - prev) / 14);
    });
  };

  const shown = hot ?? 0;
  return (
    <>
    <ol ref={listRef} className="sk-lyre" onPointerMove={onMove} onPointerLeave={() => (lastY.current = null)}>
      {steps.map((s, i) => (
        <li
          key={s.name}
          className="sk-string"
          data-hot={hot === i || undefined}
          onPointerEnter={() => setHot(i)}
          tabIndex={0}
          aria-label={`Step ${i + 1}: ${s.name}. ${s.body}`}
          onFocus={() => setHot(i)}
          onBlur={() => undefined}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              pluck(i, 0.5, 1);
            }
          }}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setHot(i);
            pluck(i, (e.clientX - r.left) / r.width, 1);
          }}
        >
          <span className="sk-string__num">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="sk-string__name">{s.name}</h3>
          <p className="sk-string__body">{s.body}</p>
          <svg className="sk-string__svg" viewBox={`0 0 ${W} 40`} preserveAspectRatio="none" aria-hidden>
            <path ref={(el) => void (paths.current[i] = el)} d={`M0 ${MID} L${W} ${MID}`} />
          </svg>
          <span className="sk-string__peg sk-string__peg--l" aria-hidden />
          <span className="sk-string__peg sk-string__peg--r" aria-hidden />
        </li>
      ))}
    </ol>
    {/* Phones: one caption under the strings for the tapped step. */}
    <p className="sk-lyre__caption" aria-live="polite">
      <span>{String(shown + 1).padStart(2, "0")}</span> {steps[shown].body}
    </p>
    </>
  );
}
