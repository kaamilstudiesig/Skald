import type { Metadata } from "next";
import { Mark } from "@/components/sk/mark";
import { POSTERS } from "@/components/sk/posters";

// Internal: lays the posters out flat so scripts/render-posters.cjs can save them as the
// images the hero band uses. Not linked anywhere and not indexed.
export const metadata: Metadata = { title: "Poster sheet", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="sk-sheet">
      {POSTERS.map((p) => (
        <div key={p.id} className="sk-poster-wrap" data-poster={p.id}>
          {p.el}
        </div>
      ))}
      {/* Social share card, saved as src/app/opengraph-image.png */}
      <div data-og="" className="sk-og">
        <Mark width={150} />
        <div>
          <div className="sk-word sk-og__word">Skald</div>
          <div className="sk-og__line sk-display">Your brand, told well.</div>
          <div className="sk-og__tag">Social media. Strategy. Story. Growth.</div>
        </div>
      </div>
    </div>
  );
}
