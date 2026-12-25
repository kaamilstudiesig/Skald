"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/site";
import { ART } from "./service-art";

const TONES = ["steel", "parch", "ink", "bone", "steel", "parch"];

export function ServicePanels({ items }: { items: Service[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="sk-panels">
      {items.map((s, i) => (
        <article
          key={s.slug}
          className={`sk-panel sk-panel--${TONES[i]}`}
          data-open={open === i || undefined}
          onMouseEnter={() => setOpen(i)}
          onFocus={() => setOpen(i)}
        >
          <button type="button" className="sk-panel__hit" tabIndex={-1} aria-hidden onClick={() => setOpen(i)} />
          <h3 className="sk-panel__word">{s.short}</h3>
          <div className="sk-panel__body">
            <div>
              <p className="sk-panel__title">{s.title}</p>
              <p className="sk-panel__line">{s.line}</p>
              <ul className="sk-panel__list">
                {s.includes.slice(0, 4).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link href={`/services/${s.slug}`} className="sk-link sk-panel__link">
                {s.slug === "seo" ? "SEO" : s.slug === "google-ads" ? "Google Ads" : "Explore " + s.short}
                <ArrowRight size={16} aria-hidden />
              </Link>
              {s.slug === "seo" && <Link href="/services/google-business-profile" className="sk-link sk-panel__link">Business Profile ↗</Link>}
              {s.slug === "google-ads" && <Link href="/services/meta-ads" className="sk-link sk-panel__link">Meta Ads ↗</Link>}
            </div>
            <div className="sk-panel__art sk-poster-wrap" aria-hidden>
              {ART[s.slug]}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
