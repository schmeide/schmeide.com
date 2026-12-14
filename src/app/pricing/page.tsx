import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { Faq } from "@/components/sections/faq";
import { PricingOverview } from "@/components/sections/pricing-overview";
import { site } from "@/content";
import type { LinkContent } from "@/content";
import type { PlanId } from "@/lib/plans";
import { innerPageMetadata, planCtaFor } from "../pages";

const page = site.pricingPage;

export const metadata: Metadata = innerPageMetadata(page);

const planCtas: Readonly<Record<PlanId, LinkContent>> = {
  starter: planCtaFor("starter"),
  business: planCtaFor("business"),
};

export default function PricingPage() {
  return (
    <main id="main">
      <PageIntro heading={page.title} lead={page.lead} />
      <PricingOverview content={page} planCtas={planCtas} />
      <Faq content={page.faq} />
    </main>
  );
}
