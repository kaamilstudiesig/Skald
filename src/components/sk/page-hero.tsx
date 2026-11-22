import Link from "next/link";
import { SplitText } from "@/components/bits/SplitText";
import { ScrollReveal } from "@/components/bits/ScrollReveal";

/** Top of every inner page: breadcrumbs, a big serif title, a lede and an optional visual. */
export function PageHero({
  crumbs,
  title,
  sub,
  art,
  tone = "ink",
  children,
}: {
  crumbs: { label: string; href?: string }[];
  /** Plain string so it can rise word by word (React Bits SplitText). */
  title: string;
  sub?: string;
  art?: React.ReactNode;
  tone?: string;
  children?: React.ReactNode;
}) {
  return (
    <section data-snap className={`sk-page-hero sk-screen tone-${tone}`}>
      <div className={`sk-wrap sk-page-hero__grid ${art ? "sk-page-hero__grid--art" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="sk-crumbs">
              {crumbs.map((c) => (
                <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
          <SplitText as="h1" text={title} trigger="load" className="sk-h1 sk-display" />
          {sub && <ScrollReveal className="sk-lede">{sub}</ScrollReveal>}
          {children}
        </div>
        {art && <div className="sk-page-hero__art">{art}</div>}
      </div>
    </section>
  );
}
