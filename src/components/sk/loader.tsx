"use client";

import { useEffect, useRef, useState } from "react";
import TextLoop from "@/components/TextLoop";
import { Mark } from "./mark";
import { signalLift } from "./signals";

const HOLD_MS = 1300; // logo on screen before the lift
const LIFT_MS = 1000; // curved-edge exit

// Same tape paths as the Delta Scaling loader (TextLoop's 1200×520 viewBox): a single
// steel tape top-left, a crossed pair (steel over copper) bottom-right.
const TAPE_TL = "M -140 330 C 140 330, 250 120, 470 140 C 700 160, 770 520, 880 700";
const TAPE_BR = "M 1360 230 C 1040 200, 860 330, 760 700";

function Tape({ d, className, cross = false, reverse = false }: { d: string; className: string; cross?: boolean; reverse?: boolean }) {
  return (
    <div className={`sk-tape ${className}`} aria-hidden>
      <TextLoop
        text="Skald  Story  Strategy"
        separator="◆"
        path={d}
        speed={cross ? 55 : 70}
        direction={reverse ? "reverse" : "forward"}
        ribbon
        ribbonColor="#447089"
        ribbonWidth={cross ? 96 : 112}
        color="#efe8dc"
        cross={cross}
        crossColor="#b6673c"
        crossAngle={26}
        fontSize={cross ? 40 : 46}
        fontWeight={600}
        letterSpacing={6}
        uppercase
        pauseOnHover={false}
        style={{ fontFamily: "var(--sk-font-word)" }}
      />
    </div>
  );
}

export function Loader() {
  const [state, setState] = useState<"run" | "lift" | "done">("run");
  const lifted = useRef(false);

  useEffect(() => {
    if (document.documentElement.dataset.skLoader === "skip") {
      signalLift(); // CSS hides the loader via html[data-sk-loader="skip"]
      return;
    }
    // Hold scrolling while the loader covers the page (the snap controller waits on this too).
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(lift, HOLD_MS);
    const safety = window.setTimeout(() => (document.body.style.overflow = ""), 5000);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(safety);
      document.body.style.overflow = "";
    };
  }, []);

  function lift() {
    if (lifted.current) return;
    lifted.current = true;
    setState("lift");
    document.body.style.overflow = "";
    signalLift();
    window.setTimeout(() => setState("done"), LIFT_MS + 60);
  }

  if (state === "done") return null;

  return (
    <div className="sk-loader" data-state={state} onPointerDown={lift} role="presentation" aria-hidden>
      <div className="sk-loader__clip">
        <Tape d={TAPE_TL} className="sk-tape--tl" />
        <Tape d={TAPE_BR} className="sk-tape--br" cross reverse />
      </div>
      <div className="sk-loader__center">
        <Mark width={80} className="sk-loader__logo" />
        <div className="sk-loader__name sk-word">Skald</div>
        <div className="sk-loader__tag">Social media. Strategy. Story. Growth.</div>
      </div>
    </div>
  );
}
