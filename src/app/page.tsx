import { SkHero } from "@/components/sk/hero";
import { Loader } from "@/components/sk/loader";
import {
  CtaSection,
  FaqSection,
  FitSection,
  MethodSection,
  NumbersSection,
  ProblemSection,
  QuotesSection,
  RosterSection,
  ServicesSection,
  WorkSection,
} from "@/components/sk/sections";

// Tones alternate so neighbours never match:
// ink hero → steel band → paper → ink → parch → ink → paper → steel (roster, or quotes once real) → parch → ink → steel → deep footer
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
      <MethodSection />
      <NumbersSection />
      <WorkSection />
      <QuotesSection />
      <RosterSection />
      <FitSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
