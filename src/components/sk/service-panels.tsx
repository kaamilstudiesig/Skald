"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/site";
import { PosterClap, PosterCut, PosterGrid, PosterMeta } from "./posters";

const ART = [<PosterClap key="a" />, <PosterCut key="b" />, <PosterGrid key="c" />, <PosterMeta key="d" />];
const TONES = ["steel", "parch", "ink", "bone"];

/** Four crafts as expanding panels (desktop: hover or focus opens one; phones: all open). */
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
                More on {s.short.toLowerCase()}
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <div className="sk-panel__art sk-poster-wrap" aria-hidden>
              {ART[i]}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
