import type { Metadata } from "next";
import { APP_URL, site } from "@/content";
import type {
  InnerPageContent,
  LegalPageContent,
  LinkContent,
} from "@/content";
import { LAUNCH_MODE, PLACEHOLDER_MODE } from "@/lib/env";
import { appHref } from "@/lib/href";
import { pickForMode } from "@/lib/launch-mode";
import type { PlanId } from "@/lib/plans";
import { isListed, isReady } from "@/lib/ready";
import { pageMetadata } from "./shared-metadata";

export const innerPages: readonly InnerPageContent[] = [
  site.earlyAccessPage,
  site.howItWorksPage,
  site.examplesPage,
  site.pricingPage,
  site.aboutPage,
  site.contactPage,
  ...site.useCases,
];

export const listedPages = innerPages.filter((page) =>
  isListed(page, PLACEHOLDER_MODE),
);

export const pageLinks: readonly LinkContent[] = listedPages.map(
  ({ navLabel, href }) => ({ label: navLabel, href }),
);

export const legalPages: readonly LegalPageContent[] = [
  site.privacy,
  site.terms,
  site.acceptableUse,
];

export const listedLegalPages = legalPages.filter((page) => isReady(page));

export const mainCta = pickForMode<LinkContent>(site.mainCta, LAUNCH_MODE);

export const planCtaFor = (planId: PlanId): LinkContent =>
  pickForMode<LinkContent>(
    {
      invite: {
        label: site.pricingPage.planCtaLabel.invite,
        href: site.mainCta.invite.href,
      },
      open: {
        label: site.pricingPage.planCtaLabel.open,
        href: appHref(APP_URL, {
          name: "go",
          plan: planId,
          intent: "pricing",
        }),
      },
    },
    LAUNCH_MODE,
  );

export const innerPageMetadata = (page: InnerPageContent): Metadata => ({
  ...pageMetadata({
    title: page.title,
    description: page.description,
    path: page.href,
  }),
  ...(isReady(page) ? {} : { robots: { index: false, follow: true } }),
});

export const legalPageMetadata = (page: LegalPageContent): Metadata => ({
  ...pageMetadata({
    title: page.title,
    description: page.description,
    path: page.href,
  }),
  ...(isReady(page) ? {} : { robots: { index: false, follow: true } }),
});
