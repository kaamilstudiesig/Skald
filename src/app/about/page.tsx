import { TiltedCard } from "@/components/bits/TiltedCard";
import type { Metadata } from "next";
import { BentoTile, MagicBento } from "@/components/bits/MagicBento";
import { Crew } from "@/components/sk/pages/crew";
import { Mark } from "@/components/sk/mark";
import { PageHero } from "@/components/sk/page-hero";
import { CtaSection, Head } from "@/components/sk/sections";
import { about } from "@/content/site";

const description = "A Bengaluru creative and digital marketing team working across film, social media, websites, search and paid advertising.";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        art={<TiltedCard amplitude={8} className="sk-hero-art"><div className="sk-hero-art__disc"><Mark onDark={false} width={150} /></div></TiltedCard>}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        title={about.title}
        sub={description}
      />

      <section data-snap className="sk-screen sk-inner tone-paper" aria-labelledby="name-title">
        <div className="sk-wrap">
          <div className="sk-name">
            <Mark onDark={false} width={320} className="sk-name__mark" />
            <div>
              <h2 id="name-title" className="sk-kicker">Why Skald</h2>
              <blockquote>
                {about.intro.split(/(\bskald\b)/).map((part, index) =>
                  part === "skald" ? <em key={index}>{part}</em> : part
                )}
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section data-snap className="sk-screen sk-inner tone-ink" aria-labelledby="principles-title">
        <div className="sk-wrap">
          <Head id="principles-title" kicker="What we believe" title="How we work." />
          <MagicBento className="sk-inner-principles">
            {about.principles.map((principle) => (
              <BentoTile className="sk-inner-principle" key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </BentoTile>
            ))}
          </MagicBento>
        </div>
      </section>

      {about.crew.length > 0 && <section data-snap className="sk-screen sk-inner tone-parch" aria-labelledby="crew-title">
        <div className="sk-wrap">
          <Head
            id="crew-title"
            kicker="The crew"
            title="The people behind the camera."
            sub="Meet the crew that takes your story from the first brief to the finished ad."
          />
          <Crew members={about.crew} />
        </div>
      </section>}

      <CtaSection tone="steel" />
    </>
  );
}
