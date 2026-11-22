"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LiquidGlass } from "@/components/bits/LiquidGlass";
import { nav } from "@/content/site";
import { Mark } from "./mark";
import { StaggeredMenu } from "./staggered-menu";

const isActive = (pathname: string, href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

/**
 * Floating bubble of clear liquid glass (the Delta Scaling build): inset from the edges,
 * a bright rim. Once the page scrolls it takes a darker tint so it reads as its own
 * layer over the light paper sections. Phones get the staggered full-screen menu.
 */
export function SkNav() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [light, setLight] = useState(false);

  // Read the section tone under the bubble so the glass stays a lighter layer than it.
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setSolid(window.scrollY > 24);
      const under = document.elementsFromPoint(window.innerWidth / 2, 40).find((el) => !el.closest(".sk-nav") && /\btone-/.test(el.className.toString()));
      const tone = under?.closest("[class*='tone-']")?.className.toString() ?? "";
      setLight(/tone-(paper|parch)\b/.test(tone));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <header className="sk-nav">
      <div className="sk-nav__bubble" data-solid={solid || undefined} data-light={light || undefined}>
        <LiquidGlass aria-hidden className="sk-nav__glass" />
        <nav aria-label="Main" className="sk-nav__inner">
          <Link href="/" className="sk-nav__brand" aria-label="Skald, home">
            <Mark width={17} onDark={!light} />
            <span className="sk-word">Skald</span>
          </Link>

          <ul className="sk-nav__links">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="sk-navlink" aria-current={isActive(pathname, l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="sk-nav__right">
            <Link href="/contact" className="sk-nav__cta">
              Start a project
              <ArrowUpRight size={15} aria-hidden />
            </Link>
            <div className="sk-nav__menu">
              <StaggeredMenu links={[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }]} pathname={pathname} />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
