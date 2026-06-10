import { CTASection } from "./CTASection";
import { FAQSection } from "./FAQSection";
import { HeroSection } from "./HeroSection";
import { LeadMagnetSection } from "./LeadMagnetSection";
import { ProblemSection } from "./ProblemSection";
import { SocialProofSection } from "./SocialProofSection";
import { SolutionSection } from "./SolutionSection";

export function LandingPage({ config }) {
  return (
    <main>
      <HeroSection {...config.hero} nav={config.nav} />
      <ProblemSection id="problem" {...config.problem} />
      <SolutionSection id="solution" {...config.solution} />
      <LeadMagnetSection id="lead-magnet" {...config.leadMagnet} />
      <SocialProofSection id="proof" {...config.socialProof} />
      <CTASection {...config.cta} />
      <FAQSection id="faq" {...config.faq} />
    </main>
  );
}
