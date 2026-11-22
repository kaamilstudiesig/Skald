import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CircularText } from "@/components/bits/CircularText";
import { BentoTile, MagicBento } from "@/components/bits/MagicBento";
import { ScrollReveal } from "@/components/bits/ScrollReveal";
import { SplitText } from "@/components/bits/SplitText";
import { TiltedCard } from "@/components/bits/TiltedCard";
import { BRAND, cta, faq, fit, formats, method, numbers, problem, roster, services, testimonials, work } from "@/content/site";
import { CaseCard } from "./case-card";
import { CountUp } from "./count-up";
import { FitLists } from "./fit-lists";
import { Frame } from "./frame";
import { Mark } from "./mark";
import { MethodLyre } from "./method-lyre";
import { Quotes } from "./quotes";
import { ServicePanels } from "./service-panels";
import { ServicesDeck } from "./services-deck";

// Every home section is one snapped screen (data-snap + .sk-screen), the Abhishta way.
// Headings rise with React Bits SplitText; ledes reveal with ScrollReveal.

export function Head({ kicker, title, sub, split = true, id }: { kicker?: string; title: string; sub?: string; split?: boolean; id?: string }) {
  return (
    <div className={`sk-head ${split ? "sk-head--split" : ""}`}>
      <div>
        {kicker && <p className="sk-kicker">{kicker}</p>}
        <SplitText text={title} id={id} className="sk-h2" />
      </div>
      {sub && <ScrollReveal className="sk-lede">{sub}</ScrollReveal>}
    </div>
  );
}

export function Marquee({ tone = "steel" }: { tone?: string }) {
  const words = [...BRAND.tagline, ...BRAND.tagline];
  const group = (hidden: boolean) => (
    <div className="sk-marquee__group" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <span key={i} className="sk-marquee__item">
          {w}
          <span className="sk-diamond" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`sk-marquee tone-${tone}`}>
      <p className="sr-only">{BRAND.tagline.join(". ")}.</p>
      <div className="sk-marquee__track" aria-hidden>
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

export function ProblemSection() {
  return (
    <section data-snap className="sk-screen sk-screen--marquee tone-paper" aria-labelledby="problem-title">
      <Marquee />
      <div className="sk-wrap sk-problem">
        <div className="sk-problem__head">
          <SplitText text={problem.title} id="problem-title" className="sk-h2" />
          <ScrollReveal className="sk-lede">{problem.sub}</ScrollReveal>
        </div>
        <ul className="sk-problem__list">
          {problem.items.map((p) => (
            <li key={p.title} className="sk-problem__item">
              <h3 className="sk-h3">{p.title}</h3>
              <p className="sk-body">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section data-snap className="sk-screen tone-ink" aria-labelledby="services-title">
      <div className="sk-wrap">
        <Head
          id="services-title"
          kicker="What we do"
          title="Four crafts, one crew."
          sub="Most brands hire a photographer, an editor, a social media person and an ads agency, and none of them talk. We’re all four, in one room."
        />
        <div className="sk-only-wide">
          <ServicePanels items={services} />
        </div>
        <div className="sk-only-narrow">
          <ServicesDeck items={services} />
        </div>
      </div>
    </section>
  );
}

export function MethodSection({ tone = "parch" }: { tone?: string }) {
  return (
    <section id="method" data-snap className={`sk-screen tone-${tone}`} aria-labelledby="method-title">
      <div className="sk-wrap">
        <Head id="method-title" kicker="The method" title={method.title} sub={method.sub} />
        <MethodLyre steps={method.steps} />
      </div>
    </section>
  );
}

export function NumbersSection() {
  return (
    <section data-snap className="sk-screen tone-ink" aria-labelledby="numbers-title">
      <div className="sk-wrap">
        <Head id="numbers-title" kicker="Our standards" title={numbers.title} sub={numbers.sub} />
        <MagicBento className="sk-bento">
          {numbers.items.map((n) => (
            <BentoTile key={n.label} className="sk-bento__tile">
              <p className="sk-stat__value">
                <CountUp value={n.value} />
                <small>{n.suffix}</small>
              </p>
              <p className="sk-stat__label">{n.label}</p>
              <p className="sk-stat__note">{n.note}</p>
            </BentoTile>
          ))}
        </MagicBento>
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section data-snap className="sk-screen tone-paper" aria-labelledby="work-title">
      <div className="sk-wrap">
        <Head
          id="work-title"
          kicker="What we make"
          title="Every format your feed needs."
          sub="One shoot, cut into everything a brand runs on. Made to look like the biggest name in your category."
        />
        <div className="sk-formats">
          {formats.map((f) => (
            <TiltedCard key={f.title} amplitude={8} className="sk-formats__card">
              <Frame tone={f.tone} title={f.title} caption={f.caption} label="Format" ratio="4 / 5" />
            </TiltedCard>
          ))}
        </div>
        {work.length > 0 && (
          <div className="sk-work" style={{ marginTop: 55 }}>
            {work.slice(0, 3).map((w) => (
              <CaseCard key={w.slug} w={w} />
            ))}
          </div>
        )}
        <div className="sk-screen__foot">
          <Link href="/work" className="sk-btn sk-btn--plain">
            See the work
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RosterSection() {
  return (
    <section data-snap className="sk-screen tone-steel" aria-labelledby="roster-title">
      <div className="sk-wrap">
        <Head id="roster-title" kicker="How we take on brands" title={roster.title} sub={roster.sub} />
        <ul className="sk-roster">
          {roster.points.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
        <div className="sk-screen__foot">
          <Link href="/contact" className="sk-btn">
            <span className="sk-btn__mark" aria-hidden>
              <Mark width={15} />
            </span>
            {roster.button}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function QuotesSection() {
  if (!testimonials.length) return null;
  return (
    <section data-snap className="sk-screen tone-steel" aria-label="What clients say">
      <div className="sk-wrap">
        <p className="sk-kicker">In their words</p>
        <Quotes items={testimonials} />
      </div>
    </section>
  );
}

export function FitSection() {
  return (
    <section data-snap className="sk-screen tone-parch" aria-labelledby="fit-title">
      <div className="sk-wrap">
        <Head id="fit-title" kicker="Who it’s for" title={fit.title} sub={fit.sub} />
        <FitLists yes={fit.yes} no={fit.no} />
        <div className="sk-industries">
          <p>Brands we love working with</p>
          <ul className="sk-chips">
            {fit.industries.map((x) => (
              <li key={x} className="sk-chip">
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ items = faq.items, title = faq.title, tone = "ink" }: { items?: { q: string; a: string }[]; title?: string; tone?: string }) {
  return (
    <section data-snap className={`sk-screen tone-${tone}`} aria-labelledby="faq-title">
      <div className="sk-wrap sk-faq">
        <div>
          <SplitText text={title} id="faq-title" className="sk-h2" />
          <p className="sk-lede">
            Something else?{" "}
            <Link href="/contact" className="sk-link">
              Ask us directly
            </Link>
            .
          </p>
        </div>
        <div>
          {items.map((f) => (
            <details key={f.q} className="sk-qa" name="faq">
              <summary>
                {f.q}
                <span className="sk-qa__icon" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection({ tone = "steel", next }: { tone?: string; next?: { href: string; label: string } }) {
  return (
    <section data-snap className={`sk-screen sk-cta tone-${tone}`} aria-labelledby="cta-title">
      <CircularText text="Social media ◆ Strategy ◆ Story ◆ Growth ◆ Social media ◆ Strategy ◆ Story ◆ Growth ◆ " size={300} className="sk-cta__badge">
        <span className="sk-cta__disc">
          <Mark onDark={false} width={96} />
        </span>
      </CircularText>
      <div className="sk-wrap sk-cta__inner">
        <SplitText text={cta.title} id="cta-title" className="sk-h2 sk-cta__title" />
        <ScrollReveal className="sk-lede">{cta.sub}</ScrollReveal>
        <Link href="/contact" className="sk-btn">
          <span className="sk-btn__mark" aria-hidden>
            <Mark width={15} />
          </span>
          {cta.button}
        </Link>
        <ul className="sk-cta__small">
          {cta.small.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {next && (
          <Link href={next.href} className="sk-link sk-cta__next">
            Next service: {next.label}
            <ArrowRight size={16} aria-hidden />
          </Link>
        )}
      </div>
    </section>
  );
}

export function SeeAll({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="sk-link">
      {label}
      <ArrowRight size={16} aria-hidden />
    </Link>
  );
}
