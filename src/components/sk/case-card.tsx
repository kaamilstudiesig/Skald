import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/content/site";
import { Frame } from "./frame";
import { Sample } from "./sample";

export function CaseCard({ w, headingLevel = 3 }: { w: Work; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="sk-case">
      <Link href={`/work/${w.slug}`} className="sk-case__media" aria-label={`${w.client} case study`} tabIndex={-1}>
        {w.cover ? <Image className="sk-project" width={1050} height={578} src={w.cover} alt={w.client} /> : <Frame tone={w.tone} title={w.client} caption={w.industry} label="Case study" ratio="4 / 5" />}
      </Link>
      <div className="sk-case__meta">
        <span>{w.client} · {w.industry}</span>
        <ul className="sk-chips" aria-label="Services">
          {w.services.map((s) => (
            <li key={s} className="sk-chip">
              {s}
            </li>
          ))}
        </ul>
        <Sample show={w.sample} />
      </div>
      <H className="sk-case__title">
        <Link href={`/work/${w.slug}`}>{w.headline}</Link>
      </H>
      {w.results.length > 0 && <dl className="sk-case__results">
        {w.results.slice(0, 2).map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>}
    </article>
  );
}
