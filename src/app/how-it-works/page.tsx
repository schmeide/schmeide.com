import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { FinalCta } from "@/components/sections/final-cta";
import { HowItWorksSteps } from "@/components/sections/how-it-works-steps";
import { site } from "@/content";
import { LAUNCH_MODE } from "@/lib/env";
import { pickForMode } from "@/lib/launch-mode";
import { innerPageMetadata, mainCta } from "../pages";

const page = site.howItWorksPage;

export const metadata: Metadata = innerPageMetadata(page);

export default function HowItWorksPage() {
  return (
    <main id="main">
      <PageIntro heading={page.title} lead={page.lead} />
      <HowItWorksSteps howItWorks={site.howItWorks} page={page} />
      <FinalCta
        content={{
          heading: page.ctaHeading,
          lead: pickForMode(page.ctaLead, LAUNCH_MODE),
        }}
        cta={mainCta}
      />
    </main>
  );
}
