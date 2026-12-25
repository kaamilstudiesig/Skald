"use client";

import { Component, useMemo, type ReactNode } from "react";
import FlexCarousel from "@/components/FlexCarousel";
import { useIntroLive, useMedia } from "./signals";

// Images rendered from ./posters.tsx (see /poster-sheet and scripts/render-posters.cjs).
const IDS = ["reel", "clap", "meta", "grid", "saga", "cut", "cal"];

const WIDE_LOOK = { cardHeight: 0.52, gap: 28, bend: 0.08, reach: 0.2 };
const SMALL_LOOK = { cardHeight: 0.7, gap: 22, bend: 0.12, reach: 0.24 };

/** Scenery behind the mark: a calm ribbon of reel frames (the Delta band, re-skinned). */
class RibbonBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export function PosterCarousel() {
  const live = useIntroLive();
  const wide = useMedia("(min-width: 1024px)", true);
  const look = wide ? WIDE_LOOK : SMALL_LOOK;
  const items = useMemo(() => IDS.map((id) => ({ src: `/posters/${id}.webp`, alt: "" })), []);

  return (
    <div className="sk-band" aria-hidden inert>
      <div className="sk-static-band">{items.map(item => <span key={item.src} style={{ backgroundImage: `url(${item.src})` }} />)}</div>
      {live && <RibbonBoundary>
        <FlexCarousel
          items={items}
          preset="ribbon"
          intro="rise"
          cardHeight={look.cardHeight}
          gap={look.gap}
          radius={14}
          fit="natural"
          bend={look.bend}
          reach={look.reach}
          dispersion={0}
          liquid={0}
          squeeze={0.04}
          autoplay={!wide}
          marquee={wide ? -34 : 0}
          interval={2.4}
          stiffness={14}
          sturdy
          captions={false}
          captureWheel={false}
          focusOnClick={false}
        />
      </RibbonBoundary>}
    </div>
  );
}
