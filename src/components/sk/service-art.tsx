import { PosterClap, PosterCut, PosterGrid, PosterMeta } from "./posters";

import { MapPin, PanelsTopLeft, Search, MousePointerClick, type LucideIcon } from "lucide-react";

function DigitalPoster({ icon: Icon, label, text }: { icon: LucideIcon; label: string; text: string }) {
  return <div className="sk-poster sk-digital">
    <div className="sk-poster__top">Skald / {label}</div>
    <Icon size="42%" strokeWidth={1.2} />
    <div className="sk-poster__serif">{text}</div>
  </div>;
}

export const ART: Record<string, React.ReactNode> = {
  production: <PosterClap />,
  "post-production": <PosterCut />,
  "social-media": <PosterGrid />,
  "website-development": <DigitalPoster icon={PanelsTopLeft} label="Web" text="Open for business." />,
  seo: <DigitalPoster icon={Search} label="SEO" text="Find your audience." />,
  "google-business-profile": <DigitalPoster icon={MapPin} label="Maps" text="Just around the corner." />,
  "google-ads": <DigitalPoster icon={MousePointerClick} label="Ads" text="After the click." />,
  "meta-ads": <PosterMeta />,
};

/** The poster that stands for each service. TODO(client): swap for real stills from his shoots. */
export function ServiceArt({ slug }: { slug: string }) {
  return (
    <div className="sk-poster-wrap" aria-hidden>
      {ART[slug]}
    </div>
  );
}
