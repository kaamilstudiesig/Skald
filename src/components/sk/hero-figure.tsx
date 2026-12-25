"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import HalftoneReveal from "@/components/HalftoneReveal";
import { useIntroLive, useMedia } from "./signals";

// The lyre-S printed as a halftone; under the cursor (or a tap) the real mark shows through.
export function HeroFigure() {
  const live = useIntroLive();
  const small = useMedia("(max-width: 767px)");
  const [ready, setReady] = useState(false);

  return (
    <div
      className="sk-figure"
      data-ready={ready || undefined}
      role="img"
      aria-label="The Skald mark, an S shaped like a lyre with copper strings, printed as a halftone. Hover or tap to reveal it."
    >
      <img src="/brand/skald-mark-on-dark.png" alt="" className="sk-figure__img" />
      <HalftoneReveal
        src="/brand/skald-hero.webp"
        fit="contain"
        mode="mono"
        shape="dot"
        cellSize={small ? 6 : 8}
        angle={45}
        inkColor="#d8ccbe"
        paperColor="#000000"
        transparent
        contrast={1.35}
        brightness={-0.05}
        lumaDots
        revealRadius={small ? 70 : 120}
        softness={0.7}
        linger={0.9}
        clickBurst={false}
        wander={false}
        intro
        play={live}
        sweep
        holdMs={1400}
        toggle
        maxDpr={1.5}
        onReady={() => setReady(true)}
        className="absolute! inset-0"
      />
    </div>
  );
}
