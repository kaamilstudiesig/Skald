"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { CONTACT } from "@/content/site";

/**
 * Phone menu, adapted from the React Bits StaggeredMenu used on the Abhishta site:
 * a copper and a steel layer sweep in from the right, the dark panel lands on top, and the
 * links rise one after another, each with its number. Escape closes it, focus
 * moves into the panel and back to the toggle, and page scroll is held.
 */
export function StaggeredMenu({ links, pathname }: { links: { label: string; href: string }[]; pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const wasOpen = useRef(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      const layers = root.querySelectorAll("[data-prelayer]");
      const panel = panelRef.current;
      const items = root.querySelectorAll("[data-menu-link]");
      const numbers = root.querySelectorAll("[data-menu-num]");
      const extras = root.querySelectorAll("[data-menu-extra]");
      gsap.set([...layers, panel], { xPercent: 101 });
      root.querySelector<HTMLElement>("[data-menu-overlay]")?.setAttribute("data-ready", "");

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      if (reduce) {
        tl.to([...layers, panel], { xPercent: 0, duration: 0.01 });
      } else {
        tl.to(layers, { xPercent: 0, duration: 0.55, stagger: 0.08 })
          .to(panel, { xPercent: 0, duration: 0.7 }, 0.14)
          .fromTo(items, { yPercent: 120 }, { yPercent: 0, duration: 0.9, stagger: 0.07 }, 0.32)
          .fromTo(numbers, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.07, ease: "power2.out" }, 0.6)
          .fromTo(extras, { opacity: 0, y: 13 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05 }, 0.5);
      }
      tlRef.current = tl;
    }, root);
    return () => ctx.revert();
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Widening past the desktop breakpoint hides the menu, so close it (and free the scroll).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => mq.matches && setOpen(false);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (!open && !wasOpen.current) return;
    wasOpen.current = open;
    if (open) {
      tl.timeScale(1).play();
      document.body.style.overflow = "hidden";
      panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    } else {
      tl.timeScale(1.6).reverse();
      document.body.style.overflow = "";
      if (panelRef.current?.contains(document.activeElement)) toggleRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a, button")].filter(
          Boolean,
        ) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div ref={rootRef} className="sk-smenu">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="sk-site-menu"
        onClick={() => setOpen((v) => !v)}
        className="sk-smenu__toggle"
        data-open={open || undefined}
      >
        <span className="sk-smenu__roll">
          <span>Menu</span>
          <span>Close</span>
        </span>
      </button>

      <div data-menu-overlay="" className="sk-smenu__overlay" data-open={open || undefined} aria-hidden={!open}>
        <button type="button" tabIndex={-1} aria-label="Close menu" onClick={close} className="sk-smenu__scrim" />
        <div data-prelayer="" className="sk-smenu__layer sk-smenu__layer--a" />
        <div data-prelayer="" className="sk-smenu__layer sk-smenu__layer--b" />
        <nav id="sk-site-menu" ref={panelRef} aria-label="Site" inert={!open} className="sk-smenu__panel">
          <ul className="sk-smenu__list">
            {links.map((link, i) => (
              <li key={link.href}>
                <Link
                  data-menu-link=""
                  href={link.href}
                  onClick={close}
                  className="sk-smenu__link"
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                  <span data-menu-num="" aria-hidden="true" className="sk-smenu__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="sk-smenu__extras">
            <Link data-menu-extra="" href="/contact" onClick={close} className="sk-smenu__cta">
              Start a project
            </Link>
            {CONTACT.email && <a data-menu-extra="" href={`mailto:${CONTACT.email}`} className="sk-smenu__mail">
              {CONTACT.email}
            </a>}
          </div>
        </nav>
      </div>
    </div>
  );
}
