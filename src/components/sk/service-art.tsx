import { PosterClap, PosterCut, PosterGrid, PosterMeta } from "./posters";

const ART: Record<string, React.ReactNode> = {
  production: <PosterClap />,
  "post-production": <PosterCut />,
  "social-media": <PosterGrid />,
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
