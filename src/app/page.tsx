import { LeadStory } from "@/components/sk/lead-story";
import { SkHero } from "@/components/sk/hero";
import { Loader } from "@/components/sk/loader";
import {
  CtaSection,
  FaqSection,
  FitSection,
  MethodSection,
  NumbersSection,
  ProblemSection,
  RosterSection,
  ServicesSection,
  WorkSection,
} from "@/components/sk/sections";

export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <noscript>
        <style>{`.sk-loader{display:none!important}.sk-mask>span,.sk-rise,.sk-figure{animation:none!important;opacity:1!important}.sk-mask>span{transform:none!important}`}</style>
      </noscript>
      <Loader />
      <SkHero />
      <ProblemSection />
      <ServicesSection />
      <WorkSection />
      <MethodSection />
      <LeadStory />
      <NumbersSection />
      <RosterSection />
      <FitSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
