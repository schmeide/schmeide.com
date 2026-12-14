import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { ExamplesList } from "@/components/sections/examples-list";
import { FinalCta } from "@/components/sections/final-cta";
import { site } from "@/content";
import { LAUNCH_MODE } from "@/lib/env";
import { pickForMode } from "@/lib/launch-mode";
import { innerPageMetadata, mainCta } from "../pages";

const page = site.examplesPage;

export const metadata: Metadata = innerPageMetadata(page);

export default function ExamplesPage() {
  return (
    <main id="main">
      <PageIntro heading={page.title} lead={page.lead} />
      <ExamplesList content={page} />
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
