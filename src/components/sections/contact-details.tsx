import { Heading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button-link";
import { Card } from "@/components/ui/card";
import { CopyText } from "@/components/ui/copy-text";
import type { ContactPageContent } from "@/content";
import { isShown } from "@/lib/copy";

export type ContactDetailsProps = {
  readonly content: ContactPageContent;
};

const HEADING_ID = "contact-details-heading";

export const ContactDetails = ({ content }: ContactDetailsProps) => {
  const emailShown = isShown(content.email);
  return (
    <Section id={null} labelledBy={HEADING_ID} tone="mint" spacing="regular">
      <div className="grid gap-6 md:grid-cols-2">
        {emailShown ? (
          <Card tone="surface" radius="panel" padding="roomy">
            <div className="flex flex-col gap-4">
              <Heading level={2} size="title" id={HEADING_ID}>
                {content.emailHeading}
              </Heading>
              <p className="text-lead text-ink-muted">
                <CopyText copy={content.email} />
              </p>
            </div>
          </Card>
        ) : null}
        <Card tone="ink" radius="panel" padding="roomy">
          <div className="flex flex-col items-start gap-5">
            <Heading level={2} size="title" id={emailShown ? null : HEADING_ID}>
              {content.earlyAccessHeading}
            </Heading>
            <p className="max-w-prose text-on-ink-muted">
              {content.earlyAccessBody}
            </p>
            <ButtonLink
              href={content.earlyAccessLink.href}
              variant="butter"
              size="regular"
            >
              {content.earlyAccessLink.label}
            </ButtonLink>
          </div>
        </Card>
      </div>
    </Section>
  );
};
