import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { work } from "@/content/site";
import Image from "next/image";
import { PageHero } from "@/components/sk/page-hero";
import { Sample } from "@/components/sk/sample";
import { Head } from "@/components/sk/sections";

// Every slug is prerendered by generateStaticParams, so the page can block on params.
export const instant = false;

export function generateStaticParams() {
  if (work.length === 0) return [{ slug: "_" }];
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  return w ? { title: `${w.client} case study`, description: w.summary, alternates: { canonical: "/work/" + slug }, robots: w.sample ? { index: false } : undefined } : {};
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = work.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const w = work[i];
  const next = work.length > 1 ? work[(i + 1) % work.length] : undefined;
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: w.client }]} title={w.client} sub={w.headline}
        art={w.cover && <Image className="sk-project" width={1050} height={578} alt={w.client} src={w.cover} />}>
        <div className="sk-case__meta sk-inner-case-meta">
          <span>{w.industry}</span>
          <ul className="sk-chips" aria-label="Services">
            {w.services.map((s) => (
              <li key={s} className="sk-chip">
                {s}
              </li>
            ))}
          </ul>
          <Sample show={w.sample} />
        </div>
        {w.website && <a className="sk-btn sk-btn--plain" href={w.website} target="_blank" rel="noopener noreferrer">Visit live website ↗</a>}
      </PageHero>

      {w.results.length > 0 && (
      <section data-snap className="sk-screen sk-inner tone-ink" aria-labelledby="results-title">
        <div className="sk-wrap">
          <Head id="results-title" kicker="Results" title="What it turned into." sub={w.summary} />
          <dl className="sk-stats sk-inner-stats" tabIndex={0} aria-label="Project results">
            {w.results.map((r) => (
              <div key={r.label} className="sk-stat">
                <dt className="sk-stat__label">{r.label}</dt>
                <dd className="sk-stat__value" style={{ order: -1, margin: 0 }}>
                  {r.value}
                </dd>
                <Sample show={w.sample} />
              </div>
            ))}
          </dl>
        </div>
      </section>)}

      <section data-snap className="sk-screen sk-inner tone-parch" aria-label="The story">
        <div className="sk-wrap sk-split sk-inner-story">
          <div>
            <h2 className="sk-h3" style={{ marginBottom: 21 }}>
              The challenge
            </h2>
            <div className="sk-prose">
              <p>{w.challenge}</p>
            </div>
          </div>
          <div>
            <h2 className="sk-h3" style={{ marginBottom: 21 }}>
              What we did
            </h2>
            <ul className="sk-ticks">
              {w.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {!w.sample && w.services.includes("Build") && w.quote?.approvedForWebsite && (
        <section data-snap className="sk-screen sk-inner tone-steel" aria-label="Client quote">
          <div className="sk-wrap">
            <figure className="sk-quote">
              <blockquote className="sk-quote__text">{w.quote.text}</blockquote>
              <figcaption className="sk-quote__by">
                <strong>{w.quote.name}</strong>
                <span>{w.quote.role}</span>
                <Sample show={w.sample} />
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {!next && <div className="sk-wrap py-10"><Link className="sk-btn sk-btn--plain" href="/contact">Start a project ↗</Link></div>}
      {next && (
        <section data-snap className="sk-screen sk-inner tone-paper" aria-label="Next case study">
          <div className="sk-wrap sk-next">
            <p className="sk-kicker" style={{ margin: 0 }}>
              Next story
            </p>
            <Link href={`/work/${next.slug}`}>
              {next.client}
              <ArrowRight size={48} aria-hidden />
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
