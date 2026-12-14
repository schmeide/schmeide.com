import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { ContactDetails } from "@/components/sections/contact-details";
import { site } from "@/content";
import { innerPageMetadata } from "../pages";

const page = site.contactPage;

export const metadata: Metadata = innerPageMetadata(page);

export default function ContactPage() {
  return (
    <main id="main">
      <PageIntro heading={page.title} lead={page.lead} />
      <ContactDetails content={page} />
    </main>
  );
}
