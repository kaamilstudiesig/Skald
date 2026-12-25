import { LeadStory } from "@/components/sk/lead-story";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, work } from "@/content/site";
import { CaseCard } from "@/components/sk/case-card";
import { PageHero } from "@/components/sk/page-hero";
import { ServiceArt } from "@/components/sk/service-art";
import { CtaSection, QuotesSection, FaqSection, Head } from "@/components/sk/sections";

// Every slug is prerendered by generateStaticParams, so the page can block on params.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title + " in Bengaluru", alternates: { canonical: "/services/" + slug }, description: `${s.line} ${s.body}` } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const i = services.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const next = services[(i + 1) % services.length];
  const related = work.filter((w) => w.services.includes(s.short));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.title }]}
        title={s.title}
        sub={s.line}
        art={
          <div style={{ rotate: "4deg" }}>
            <ServiceArt slug={s.slug} />
          </div>
        }
      />

      <section data-snap className="sk-screen sk-inner tone-paper" aria-labelledby="included-title">
        <div className="sk-wrap sk-split">
          <div>
            <p className="sk-kicker">What it is</p>
            <div className="sk-prose">
              <p>{s.body}</p>
            </div>
          </div>
          <div>
            <h2 id="included-title" className="sk-h3" style={{ marginBottom: 21 }}>
              What&rsquo;s included
            </h2>
            <ul className="sk-inner-included">
              {s.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section data-snap className="sk-screen sk-inner tone-ink" aria-labelledby="steps-title">
        <div className="sk-wrap">
          <Head id="steps-title" kicker="How it runs" title="Three steps, every time." />
          <ol className="sk-steps sk-inner-steps">
            {s.steps.map((st) => (
              <li key={st.title}>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-snap className="sk-screen sk-inner tone-parch" aria-labelledby="outcomes-title">
        <div className="sk-wrap sk-split">
          <h2 id="outcomes-title" className="sk-h2">
            What changes.
          </h2>
          <div className="sk-fit__yes sk-fit" style={{ display: "block" }}>
            <ul>
              {s.outcomes.map((o) => (
                <li key={o} style={{ fontFamily: "var(--sk-font-display)", fontSize: "clamp(24px, 2.4vw, 32px)", fontWeight: 600, lineHeight: 1.15 }}>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section data-snap className="sk-screen sk-inner tone-paper" aria-labelledby="related-title">
          <div className="sk-wrap">
            <Head id="related-title" kicker="In practice" title="Where we’ve done it." />
            <div className="sk-work" tabIndex={0} role="region" aria-label="Related case studies">
              {related.map((w) => (
                <CaseCard key={w.slug} w={w} />
              ))}
            </div>
          </div>
        </section>
      )}

      <LeadStory source={slug} />
      {slug === "website-development" && <QuotesSection />}
      <FaqSection items={s.faq} title={`${s.short}, answered.`} tone="ink" />

      <CtaSection tone="steel" next={{ href: `/services/${next.slug}`, label: next.title }} />
    </>
  );
}
