import Link from "next/link";
import { hero } from "@/content/site";
import { HeroFigure } from "./hero-figure";
import { Mark } from "./mark";
import { PosterCarousel } from "./poster-carousel";
import { RotatingWord } from "./rotating-word";

const v = (o: Record<string, string | number>) => o as React.CSSProperties;

// Delta Scaling hero layout: headline top-left, the figure centred and cut by the bottom
// edge, a band of reel frames behind it, a CTA pill bottom-left and a paper note.
export function SkHero() {
  return (
    <section id="top" data-snap className="sk-hero tone-ink" aria-labelledby="sk-hero-title">
      <h1 id="sk-hero-title" className="sk-h1 sk-display">
        <span className="sk-mask" style={v({ "--i": 0 })}>
          <span>{hero.lineA}</span>
        </span>
        <span className="sk-mask" style={v({ "--i": 1 })}>
          <span>{hero.lineB}</span>
        </span>
        <span className="sk-mask" style={v({ "--i": 2 })}>
          <span>
            <RotatingWord words={hero.rotating} className="sk-h1__box" />
          </span>
        </span>
      </h1>

      <PosterCarousel />
      <HeroFigure />

      <Link href="/contact" className="sk-btn sk-pill sk-rise" style={v({ "--d": "0.9s" })}>
        <span className="sk-btn__mark" aria-hidden>
          <Mark width={15} />
        </span>
        {hero.cta}
      </Link>

      <div className="sk-note sk-rise" style={v({ "--d": "1s" })}>
        <span className="sk-note__tape" aria-hidden />
        <p>
          {hero.note.before}
          <mark className="sk-hl">{hero.note.hl1}</mark>
          {hero.note.mid}
          <s className="sk-strike">{hero.note.strike}</s>
          {hero.note.after}
        </p>
      </div>
    </section>
  );
}
