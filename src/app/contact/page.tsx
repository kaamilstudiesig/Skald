import { TiltedCard } from "@/components/bits/TiltedCard";
import { PosterSaga } from "@/components/sk/posters";
import type { Metadata } from "next";
import { ContactForm } from "@/components/sk/contact-form";
import { PageHero } from "@/components/sk/page-hero";
import { FaqSection } from "@/components/sk/sections";
import { CONTACT } from "@/content/site";

const description = "Tell us about your brand. Send a brief by email or message us on WhatsApp.";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        art={<TiltedCard amplitude={8} className="sk-hero-art"><div className="sk-poster-wrap" aria-hidden><PosterSaga /></div></TiltedCard>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Start a project."
        sub={description}
      />

      <section data-snap className="sk-screen sk-inner tone-paper" aria-label="Project enquiries">
        <div className="sk-wrap sk-contact">
          <div className="sk-contact__info">
            {CONTACT.email && (<div className="sk-contact__line">
              <span>Email</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>)}
            {CONTACT.whatsapp && (<div className="sk-contact__line">
              <span>WhatsApp</span>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">+91 63623 51909</a>
            </div>)}
            {CONTACT.instagram && (<div className="sk-contact__line">
              <span>Instagram</span>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Follow the work</a>
            </div>)}
            <div className="sk-inner-contact-next">
              <h2 className="sk-kicker">What happens next</h2>
              <ol className="sk-steps">
                <li>
                  <h3>We read your brief</h3>
                  <p>We look at what you sell, who buys it and what you want to change.</p>
                </li>
                <li>
                  <h3>A 30-minute call</h3>
                  <p>We look at your website, profiles and campaigns together and tell you what we’d change first.</p>
                </li>
                <li>
                  <h3>A clear proposal</h3>
                  <p>After the call, we send a proposal built around what you need.</p>
                </li>
              </ol>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <FaqSection tone="ink" />
    </>
  );
}
