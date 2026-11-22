"use client";

import { useState } from "react";

/** Desktop shows both lists side by side; phones switch between them with two pills. */
export function FitLists({ yes, no }: { yes: string[]; no: string[] }) {
  const [tab, setTab] = useState<"yes" | "no">("yes");
  return (
    <div className="sk-fit" data-tab={tab}>
      <div className="sk-fit__tabs" role="tablist" aria-label="Who we work with">
        <button type="button" role="tab" aria-selected={tab === "yes"} onClick={() => setTab("yes")}>
          A fit
        </button>
        <button type="button" role="tab" aria-selected={tab === "no"} onClick={() => setTab("no")}>
          Not a fit
        </button>
      </div>
      <div className="sk-fit__yes">
        <h3>We&rsquo;re a fit if you&rsquo;re</h3>
        <ul>
          {yes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      <div className="sk-fit__no">
        <h3>Probably not a fit if you&rsquo;re</h3>
        <ul>
          {no.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
