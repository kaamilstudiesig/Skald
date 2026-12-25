"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CardSwap } from "@/components/bits/CardSwap";
import type { Service } from "@/content/site";
import { ART } from "./service-art";

const TONES = ["steel", "parch", "ink", "bone", "steel", "parch"];

export function ServicesDeck({ items }: { items: Service[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="sk-deck">
      <CardSwap active={active} onActiveChange={setActive} label="Services" className="sk-deck__stage">
        {items.map((s, i) => (
          <article key={s.slug} className={`sk-panel sk-panel--${TONES[i]} sk-deck__card`}>
            <div className="sk-deck__top">
              <h3 className="sk-panel__word">{s.short}</h3>
              <div className="sk-deck__art sk-poster-wrap" aria-hidden>
                {ART[s.slug]}
              </div>
            </div>
            <p className="sk-panel__title">{s.title}</p>
            <p className="sk-panel__line">{s.line}</p>
            <Link href={`/services/${s.slug}`} className="sk-link sk-panel__link">
                {s.slug === "seo" ? "SEO" : s.slug === "google-ads" ? "Google Ads" : "Explore " + s.short}
                <ArrowRight size={16} aria-hidden />
              </Link>
              {s.slug === "seo" && <Link href="/services/google-business-profile" className="sk-link sk-panel__link">Business Profile ↗</Link>}
              {s.slug === "google-ads" && <Link href="/services/meta-ads" className="sk-link sk-panel__link">Meta Ads ↗</Link>}
          </article>
        ))}
      </CardSwap>
      <div className="sk-deck__dots" aria-hidden>
        {items.map((s, i) => (
          <span key={s.slug} data-on={i === active || undefined} />
        ))}
        <em>Drag the card</em>
      </div>
    </div>
  );
}
