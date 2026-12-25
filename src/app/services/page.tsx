import { LeadStory } from "@/components/sk/lead-story";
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
  alternates: { canonical: "/services" },
  title: "Services",
  description: "Photo and video production, editing, social media, websites, SEO, Google Business Profile and paid advertising in Bengaluru.",
};

const models = [
  { name: "Local presence", line: "Give customers a place to find you and book.",
    ticks: ["Business website", "Google Business Profile for eligible businesses", "On-page SEO", "Enquiry setup"], price: "Project quote" },
  { name: "Brand growth", line: "Stay visible between launches.",
    ticks: ["Content production", "Social media management", "Local SEO", "Meta Ads management"], price: "Monthly quote plus ad spend", hero: true },
  { name: "Full digital", line: "Connect search, social and the website.",
    ticks: ["Web development", "Content and social media", "Ongoing SEO and profile updates", "Google and Meta campaigns"], price: "Project and monthly fees plus ad spend" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title="One brand. Every touchpoint."
        sub="Choose a single service or bring your content, website, search and advertising together with one crew."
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
                  <Link className="sk-link" href="/contact">Get a custom quote ↗</Link>
                </BentoTile>
              ))}
            </MagicBento>
          </div>
        </div>
      </section>

      <MethodSection tone="parch" />
      <LeadStory />
      <FaqSection tone="ink" />
      <CtaSection tone="steel" />
    </>
  );
}
