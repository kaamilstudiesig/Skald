"use client";

import { useState } from "react";
import type { Work } from "@/content/site";
import { CaseCard } from "./case-card";



/** All case studies with service filters. */
export function WorkGrid({ items }: { items: Work[] }) {
  const filters = ["All", ...new Set(items.flatMap(item => item.services))];
  const [f, setF] = useState("All");
  const shown = f === "All" ? items : items.filter((w) => w.services.includes(f));
  return (
    <>
      {filters.length > 2 && <div className="sk-filters" role="group" aria-label="Filter by service">
        {filters.map((x) => (
          <button key={x} type="button" className="sk-filter" aria-pressed={f === x} onClick={() => setF(x)}>
            {x}
          </button>
        ))}
      </div>}
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "case study" : "case studies"} shown
      </p>
      <div className="sk-work">
        {shown.map((w) => (
          <CaseCard key={w.slug} w={w} headingLevel={2} />
        ))}
      </div>
    </>
  );
}
