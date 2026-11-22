import { Play } from "lucide-react";

type Tone = "steel" | "ink" | "copper" | "parch";

/**
 * A designed stand-in for a reel or photo until the client's real media arrives.
 * TODO(client): replace with <video>/<Image> of the real work.
 */
export function Frame({
  tone = "steel",
  title,
  caption,
  label = "Reel",
  ratio = "9 / 16",
  strings = 3,
}: {
  tone?: Tone;
  title: string;
  caption?: string;
  label?: string;
  ratio?: string;
  strings?: number;
}) {
  return (
    <div className={`sk-frame sk-frame--${tone}`} style={{ "--ratio": ratio } as React.CSSProperties} role="img" aria-label={`${label}: ${title}`}>
      <div className="sk-frame__strings" aria-hidden>
        {Array.from({ length: strings }, (_, i) => (
          <i key={i} style={{ top: `${22 + i * 9}%` }} />
        ))}
      </div>
      <div className="sk-frame__top" aria-hidden>
        <span>{label}</span>
        <span>Skald</span>
      </div>
      <span className="sk-frame__play" aria-hidden>
        <Play size={20} fill="currentColor" />
      </span>
      <div aria-hidden>
        <div className="sk-frame__title">{title}</div>
        {caption && <div className="sk-frame__cap">{caption}</div>}
      </div>
    </div>
  );
}
