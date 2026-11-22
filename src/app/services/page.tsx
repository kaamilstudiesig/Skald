import type { Metadata } from "next";
import { BentoTile, MagicBento } from "@/components/bits/MagicBento";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/site";
import { PageHero } from "@/components/sk/page-hero";
import { PosterReel } from "@/components/sk/posters";
import { ServiceArt } from "@/components/sk/service-art";
import { CtaSection, FaqSection, Head, MethodSection } from "@/components/sk/sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Photo and video production, editing, social media management and Meta ads, run by one crew around one story.",
};

// TODO(client): pricing. Each model says "quoted after a call" until he decides what to show.
const models = [
  {
    name: "Project",
    line: "A single shoot, launch or campaign, start to finish.",
    ticks: ["Creative direction and shot list", "Shoot day with our crew", "Edited photos and reels", "Ready for every channel"],
    price: "Quoted per project",
  },
  {
    name: "Monthly",
    line: "Your social media run end to end, with a shoot every month.",
    ticks: ["Strategy and content calendar", "A monthly shoot day", "Edits, captions and posting", "Comments, DMs and a monthly report"],
    price: "Monthly retainer, quoted after a call",
    hero: true,
  },
  {
    name: "Full crew",
    line: "Everything in Monthly, plus Meta ads built on the same content.",
    ticks: ["Everything in Monthly", "Ad account, pixel and tracking", "Creative testing every week", "Spend that follows results"],
    price: "Monthly retainer, quoted after a call",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title="Shoot it. Cut it. Post it. Grow it."
        sub="Four crafts that usually live in four different companies. At Skald they share one room, one calendar and one story."
        art={
          <div className="sk-poster-wrap" style={{ rotate: "4deg" }} aria-hidden>
            <PosterReel />
          </div>
        }
      />

      {services.map((s, index) => (
        <section
          data-snap
          key={s.slug}
          className={`sk-screen sk-inner sk-inner-service tone-${index % 2 === 0 ? "paper" : "parch"}`}
          aria-labelledby={`${s.slug}-title`}
        >
          <div className="sk-wrap sk-row">
            <div className="sk-row__art">
              <ServiceArt slug={s.slug} />
            </div>
            <div>
              <p className="sk-row__word">{s.short}</p>
              <h2 id={`${s.slug}-title`} className="sk-h2">{s.title}</h2>
              <p className="sk-lede">{s.body}</p>
              <ul className="sk-ticks sk-inner-service__list">
                {s.includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link href={`/services/${s.slug}`} className="sk-link sk-inner-service__link">
                More on {s.title.toLowerCase()}
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section data-snap className="sk-screen sk-inner tone-ink" aria-labelledby="models-title">
        <div className="sk-wrap">
          <Head id="models-title" kicker="Ways to work" title="Pick a starting point." sub="Every brand is different, so every proposal is too. These are the three shapes most work takes." />
          <div className="sk-inner-models-viewport" tabIndex={0} role="region" aria-label="Engagement models">
            <MagicBento className="sk-models sk-inner-models">
              {models.map((m) => (
                <BentoTile key={m.name} className={`sk-model ${m.hero ? "sk-model--hero" : ""}`}>
                  <h3>{m.name}</h3>
                  <p>{m.line}</p>
                  <ul className="sk-ticks">
                    {m.ticks.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p className="sk-model__price">{m.price}</p>
                </BentoTile>
              ))}
            </MagicBento>
          </div>
        </div>
      </section>

      <MethodSection tone="parch" />
      <FaqSection tone="ink" />
      <CtaSection tone="steel" />
    </>
  );
}
