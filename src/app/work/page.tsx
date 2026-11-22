import { PosterReel } from "@/components/sk/posters";
import type { Metadata } from "next";
import { TiltedCard } from "@/components/bits/TiltedCard";
import Link from "next/link";
import { formats, work } from "@/content/site";
import { Frame } from "@/components/sk/frame";
import { Mark } from "@/components/sk/mark";
import { PageHero } from "@/components/sk/page-hero";
import { CtaSection, Head } from "@/components/sk/sections";
import { WorkGrid } from "@/components/sk/work-grid";

export const metadata: Metadata = {
  title: "Work",
  description: "What Skald makes: reels, brand films, product shoots, ad creatives, founder content and carousels.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        art={<TiltedCard amplitude={8} className="sk-hero-art"><div className="sk-poster-wrap" aria-hidden><PosterReel /></div></TiltedCard>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        title="The work."
        sub="Reels, films, shoots and ads, made for brands that want to look like the biggest name in their category."
      />
      <section data-snap className={`sk-screen sk-inner ${work.length > 0 ? "tone-parch" : "tone-paper"}`}>
        <div className="sk-wrap">
          <Head kicker="What we make" title="Every format your feed needs." />
          <div className="sk-formats" tabIndex={0} role="region" aria-label="Formats">
            {formats.map((f) => (
              <TiltedCard key={f.title} amplitude={8} className="sk-formats__card">
                <Frame tone={f.tone} title={f.title} caption={f.caption} label="Format" />
              </TiltedCard>
            ))}
          </div>
        </div>
      </section>
      {work.length > 0 && (
        <section data-snap className="sk-screen sk-inner tone-paper" aria-label="Case studies">
          <div className="sk-wrap">
            <Head kicker="Case studies" title="Brands we’ve told." />
            <div tabIndex={0} role="region" aria-label="Filter and browse case studies">
              <WorkGrid items={work} />
            </div>
          </div>
        </section>
      )}
      <section data-snap className="sk-screen sk-inner sk-inner-results tone-ink">
        <div className="sk-wrap">
          <Head
            kicker="Results"
            title="Client results, walked through live."
            sub="We show real campaigns and their numbers on a call, with the context behind them. Book one and we’ll take you through the work closest to your brand."
          />
          <Link href="/contact" className="sk-btn">
            <span className="sk-btn__mark" aria-hidden><Mark width={15} /></span>
            See the work on a call
          </Link>
        </div>
      </section>
      <CtaSection tone="steel" />
    </>
  );
}
