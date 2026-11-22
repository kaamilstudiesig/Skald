import { siMeta } from "simple-icons";

// Reel-frame graphics for the hero band, in Skald's palette. They show the crafts
// (shoot, edit, post, ads), never results, so nothing here is a claim.

function Glyph({ path, className }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d={path} fill="currentColor" />
    </svg>
  );
}

export function PosterReel() {
  return (
    <div className="sk-poster sk-poster--reel">
      <div className="sk-poster__progress">
        <span className="is-on" />
        <span className="is-on" />
        <span />
        <span />
      </div>
      <div className="sk-poster__rail" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div>
        <div className="sk-poster__serif">
          Stop
          <br />
          the scroll.
        </div>
        <div className="sk-poster__foot" style={{ marginTop: "4cqw" }}>
          Reel, first three seconds
        </div>
      </div>
    </div>
  );
}

export function PosterClap() {
  return (
    <div className="sk-poster sk-poster--clap">
      <div>
        <div className="sk-poster__clap" />
        <div className="sk-poster__slate">
          <div>
            Scene<b>04</b>
          </div>
          <div>
            Take<b>2</b>
          </div>
          <div>
            Roll<b>A</b>
          </div>
          <div>
            Crew<b>Skald</b>
          </div>
        </div>
      </div>
      <div className="sk-poster__top">
        <span className="sk-poster__rec">Shoot day</span>
        <span>Rolling</span>
      </div>
    </div>
  );
}

export function PosterMeta() {
  const bars = [30, 42, 38, 56, 64, 80, 100];
  return (
    <div className="sk-poster sk-poster--meta">
      <div className="sk-poster__top">
        <Glyph path={siMeta.path} className="sk-poster__meta-logo" />
        <span>Ads</span>
      </div>
      <div className="sk-poster__serif">
        Spend that
        <br />
        earns.
      </div>
      <div className="sk-poster__bars" aria-hidden>
        {bars.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} className={i === bars.length - 1 ? "is-hi" : undefined} />
        ))}
      </div>
    </div>
  );
}

export function PosterGrid() {
  return (
    <div className="sk-poster sk-poster--grid">
      <div className="sk-poster__top">
        <span>The grid</span>
        <span>Planned</span>
      </div>
      <div className="sk-poster__tiles" aria-hidden>
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="sk-poster__serif">One brand, one look.</div>
    </div>
  );
}

export function PosterSaga() {
  return (
    <div className="sk-poster sk-poster--saga">
      <div className="sk-poster__strings" aria-hidden>
        {[18, 30, 42, 54].map((t) => (
          <i key={t} style={{ top: `${t}%` }} />
        ))}
      </div>
      <div className="sk-poster__serif" style={{ position: "relative" }}>
        Every brand
        <br />
        has a saga.
      </div>
    </div>
  );
}

export function PosterCut() {
  const a = [22, 14, 30, 18];
  const b = [12, 26, 20, 28];
  const c = [40, 30, 24];
  return (
    <div className="sk-poster sk-poster--cut">
      <div className="sk-poster__top">
        <span>Cut 04</span>
        <span>00:00:14:08</span>
      </div>
      <div className="sk-poster__serif">Edit for the last frame too.</div>
      <div className="sk-poster__track" aria-hidden>
        {a.map((w, i) => (
          <span key={i} style={{ flex: w }} />
        ))}
      </div>
      <div className="sk-poster__track sk-poster__track--b" aria-hidden>
        {b.map((w, i) => (
          <span key={i} style={{ flex: w }} />
        ))}
      </div>
      <div className="sk-poster__track sk-poster__track--c" aria-hidden>
        {c.map((w, i) => (
          <span key={i} style={{ flex: w }} />
        ))}
      </div>
      <span className="sk-poster__head" aria-hidden />
    </div>
  );
}

export function PosterCal() {
  const on = new Set([1, 3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26]);
  const hi = new Set([5, 19]);
  return (
    <div className="sk-poster sk-poster--cal">
      <div className="sk-poster__top">
        <span>Content calendar</span>
      </div>
      <div className="sk-poster__serif">
        Planned a month
        <br />
        ahead.
      </div>
      <div className="sk-poster__cal" aria-hidden>
        {Array.from({ length: 28 }, (_, i) => (
          <span key={i} className={hi.has(i) ? "is-hi" : on.has(i) ? "is-on" : undefined} />
        ))}
      </div>
    </div>
  );
}

export const POSTERS = [
  { id: "reel", el: <PosterReel />, alt: "Reel frame: stop the scroll" },
  { id: "clap", el: <PosterClap />, alt: "Clapperboard: shoot day" },
  { id: "meta", el: <PosterMeta />, alt: "Meta ads: spend that earns" },
  { id: "grid", el: <PosterGrid />, alt: "Instagram grid: one brand, one look" },
  { id: "saga", el: <PosterSaga />, alt: "Every brand has a saga" },
  { id: "cut", el: <PosterCut />, alt: "Edit timeline: cut 04" },
  { id: "cal", el: <PosterCal />, alt: "Content calendar planned a month ahead" },
];
