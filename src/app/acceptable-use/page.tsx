import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { site } from "@/content";
import { legalPageMetadata } from "../pages";

const page = site.acceptableUse;

export const metadata: Metadata = legalPageMetadata(page);

export default function AcceptableUsePage() {
  return (
    <main id="main">
      <LegalPage content={page} />
    </main>
  );
}
