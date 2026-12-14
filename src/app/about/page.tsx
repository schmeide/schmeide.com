import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { AboutStory } from "@/components/sections/about-story";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { PRODUCT_NAME, SITE_URL, site } from "@/content";
import { LAUNCH_MODE } from "@/lib/env";
import { pickForMode } from "@/lib/launch-mode";
import { isConfirmed } from "@/lib/placeholder";
import { organizationJsonLd } from "@/lib/structured-data";
import type { ConfirmedPerson } from "@/lib/structured-data";
import { innerPageMetadata, mainCta } from "../pages";

const page = site.aboutPage;

export const metadata: Metadata = innerPageMetadata(page);

const confirmedFounders = page.members.flatMap(
  ({ name, role, bio }): readonly ConfirmedPerson[] =>
    isConfirmed(name)
      ? [
          {
            name,
            ...(isConfirmed(role) ? { role } : {}),
            ...(isConfirmed(bio) ? { bio } : {}),
          },
        ]
      : [],
);

export default function AboutPage() {
  return (
    <main id="main">
      <PageIntro heading={page.title} lead={page.lead} />
      <AboutStory content={page} />
      <FinalCta
        content={{
          heading: page.ctaHeading,
          lead: pickForMode(page.ctaLead, LAUNCH_MODE),
        }}
        cta={mainCta}
      />
      <JsonLd
        data={organizationJsonLd({
          name: PRODUCT_NAME,
          url: SITE_URL,
          description: site.meta.description,
          founders: confirmedFounders,
        })}
      />
    </main>
  );
}
