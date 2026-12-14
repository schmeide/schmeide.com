import { Heading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { SectionIntro } from "@/components/layout/section-intro";
import { Stack } from "@/components/layout/stack";
import { Card } from "@/components/ui/card";
import { CopyText } from "@/components/ui/copy-text";
import { RoundedImage } from "@/components/ui/rounded-image";
import { TextLink } from "@/components/ui/text-link";
import type { AboutPageContent } from "@/content";
import { isShown } from "@/lib/copy";

export type AboutStoryProps = {
  readonly content: AboutPageContent;
};

const FOUNDERS_HEADING_ID = "founders-heading";

const OPERATIONS_HEADING_ID = "operations-heading";

const BELIEF_HEADING_ID = "belief-heading";

export const AboutStory = ({ content }: AboutStoryProps) => {
  const members = content.members.filter((member) => isShown(member.name));
  return (
    <>
      {members.length === 0 ? null : (
        <Section
          id="founders"
          labelledBy={FOUNDERS_HEADING_ID}
          tone="mint"
          spacing="regular"
        >
          <Stack gap="section">
            <SectionIntro
              id={FOUNDERS_HEADING_ID}
              heading={content.foundersHeading}
              lead={content.foundersLead}
              tone="light"
              size="display-2"
            />
            <ul role="list" className="grid gap-5 sm:grid-cols-2">
              {members.map((member, index) => (
                <li key={index}>
                  <Card tone="surface" radius="card" padding="regular">
                    <div className="flex flex-col gap-5">
                      <div className="w-28">
                        {member.photo === null ? (
                          <div
                            aria-hidden="true"
                            className="aspect-square rounded-card bg-mint"
                          />
                        ) : (
                          <RoundedImage
                            image={member.photo}
                            sizes="112px"
                            radius="card"
                            priority={false}
                          />
                        )}
                      </div>
                      <div className="flex flex-col gap-1">
                        <Heading level={3} size="title" id={null}>
                          <CopyText copy={member.name} />
                        </Heading>
                        {isShown(member.role) ? (
                          <p className="font-semibold">
                            <CopyText copy={member.role} />
                          </p>
                        ) : null}
                      </div>
                      {isShown(member.bio) ? (
                        <p className="text-ink-muted">
                          <CopyText copy={member.bio} />
                        </p>
                      ) : null}
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </Stack>
        </Section>
      )}
      <Section
        id="operations"
        labelledBy={OPERATIONS_HEADING_ID}
        tone="surface"
        spacing={members.length === 0 ? "joined" : "regular"}
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Heading level={2} size="display-2" id={OPERATIONS_HEADING_ID}>
              {content.operationsHeading}
            </Heading>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-7">
            {content.operationsBody.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-prose text-lead text-ink-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>
      <Section
        id="why-we-built-it"
        labelledBy={BELIEF_HEADING_ID}
        tone="ink"
        spacing="regular"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <Heading level={2} size="display-2" id={BELIEF_HEADING_ID}>
              {content.beliefHeading}
            </Heading>
            {content.beliefBody.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-prose text-lead text-on-ink-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="lg:col-span-5">
            <Card tone="surface" radius="panel" padding="regular">
              <div className="flex flex-col items-start gap-4">
                <Heading level={3} size="title" id={null}>
                  {content.contactHeading}
                </Heading>
                <p className="max-w-prose text-ink-muted">
                  {content.contactLead}
                </p>
                <TextLink href={content.contactLink.href} weight="strong">
                  {content.contactLink.label}
                </TextLink>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
};
