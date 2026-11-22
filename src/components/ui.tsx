import type { ReactNode } from "react";
import { SplitText } from "@/components/bits/SplitText";
import { ScrollReveal } from "@/components/bits/ScrollReveal";

// Shared helpers, ported from the Abhishta site so the React Bits components work the same way.

export const container = "sk-wrap";

/** One screen-high snapped page: content centred, top clears the fixed navbar. Pair with `data-snap`. */
export const screen = "sk-screen";

type ButtonVariant = "primary" | "secondary" | "gold" | "ghost-light";
const variants: Record<ButtonVariant, string> = {
  primary: "bg-forest text-paper hover:bg-farm",
  secondary: "border-[1.5px] border-forest text-forest hover:bg-forest hover:text-paper",
  gold: "bg-paper text-forest hover:bg-gold-soft",
  "ghost-light": "border-[1.5px] border-paper/50 text-paper hover:border-paper hover:bg-paper hover:text-forest",
};
export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `inline-flex min-h-[48px] items-center justify-center gap-s8 rounded-btn px-s21 text-[15px] font-medium transition-colors duration-300 ${variants[variant]} ${extra}`;
}

/** Copper rule → serif H2 rising word by word (SplitText) → lead revealed on scroll (ScrollReveal). */
export function SectionHeader({
  title,
  lead,
  id,
  className = "",
  children,
}: {
  title: string;
  lead?: string;
  id?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header className={`sk-head ${className}`}>
      <div>
        <span aria-hidden className="sk-head__rule" />
        <SplitText text={title} id={id} className="sk-h2" />
      </div>
      {lead ? <ScrollReveal className="sk-lede">{lead}</ScrollReveal> : null}
      {children}
    </header>
  );
}
