import Link from "next/link";
import { BRAND, CONTACT, nav, services } from "@/content/site";
import { Mark } from "./mark";
import { FooterWord } from "./footer-word";

const YEAR = 2026; // TODO: bump yearly (kept static so the page can prerender)

export function SkFooter() {
  return (
    <footer className="sk-footer tone-deep">
      <div className="sk-wrap">
        <div className="sk-footer__grid">
          <div className="sk-footer__brand">
            <Mark width={26} />
            <p>A creative and digital marketing agency in Bengaluru. Content, websites, search and advertising.</p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>
              {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Talk to us</h2>
            <Link href="/contact">Start a project ↗</Link>
            <ul>
              {CONTACT.email && (<li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>)}
              {CONTACT.whatsapp && (<li>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>)}
              {CONTACT.instagram && (<li>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>)}
              {CONTACT.linkedin && (<li>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>)}
            </ul>
          </div>
        </div>
        <FooterWord />
        <div className="sk-footer__base">
          <span>
            © {YEAR} {BRAND.name}. {CONTACT.city}.
          </span>
          <span className="sk-footer__tag">{BRAND.tagline.join(". ")}.</span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
