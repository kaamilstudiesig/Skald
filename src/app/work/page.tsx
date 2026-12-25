import { PosterReel } from "@/components/sk/posters";
import type { Metadata } from "next";
import { TiltedCard } from "@/components/bits/TiltedCard";
import { formats, work } from "@/content/site";
import { Frame } from "@/components/sk/frame";
import { PageHero } from "@/components/sk/page-hero";
import { CtaSection, Head } from "@/components/sk/sections";
import { WorkGrid } from "@/components/sk/work-grid";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description: "What Skald makes: reels, brand films, product shoots, ad creatives, websites and search campaigns.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        art={<TiltedCard amplitude={8} className="sk-hero-art"><div className="sk-poster-wrap" aria-hidden><PosterReel /></div></TiltedCard>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        title="The work."
        sub="Explore the content, sites and campaigns we create for brands."
      />
      {work.length > 0 && (
        <section data-snap className="sk-screen sk-inner tone-paper" aria-label="Case studies">
          <div className="sk-wrap">
            <Head kicker="Case studies" title="Selected projects." />
            <div tabIndex={0} role="region" aria-label="Filter and browse case studies">
              <WorkGrid items={work} />
            </div>
          </div>
        </section>
      )}
      <section data-snap className={`sk-screen sk-inner ${work.length > 0 ? "tone-parch" : "tone-paper"}`}>
        <div className="sk-wrap">
          <Head kicker="What we make" title="From reels to websites." />
          <div className="sk-formats" tabIndex={0} role="region" aria-label="Formats">
            {formats.map((f) => (
              <TiltedCard key={f.title} amplitude={8} className="sk-formats__card">
                <Frame tone={f.tone} title={f.title} caption={f.caption} label="Format" />
              </TiltedCard>
            ))}
          </div>
        </div>
      </section>
      <CtaSection tone="steel" />
    </>
  );
}
