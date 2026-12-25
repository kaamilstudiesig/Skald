import type { Metadata } from "next";
import { FreeScroll } from "@/components/sk/free-scroll";
import { privacyHtml } from "@/content/legal";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" }, title: "Privacy policy" };

export default function Page() {
  return (
    <>
    <FreeScroll />
    <section className="sk-section tone-paper" style={{ paddingTop: "clamp(140px, 16vw, 200px)" }}>
      <div className="sk-wrap">
        <article className="sk-legal" dangerouslySetInnerHTML={{ __html: privacyHtml }} />
      </div>
    </section>
    </>
  );
}
