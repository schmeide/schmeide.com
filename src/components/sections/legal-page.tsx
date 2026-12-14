import { Heading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { CopyText } from "@/components/ui/copy-text";
import { TextLink } from "@/components/ui/text-link";
import type { LegalPageContent } from "@/content";
import { isShown } from "@/lib/copy";

export type LegalPageProps = {
  readonly content: LegalPageContent;
};

const HEADING_ID = "page-heading";

export const LegalPage = ({ content }: LegalPageProps) => {
  const showDate = isShown(content.lastChanged);
  const showVersion = isShown(content.version);
  const shownSections = content.sections
    .map((section) => ({
      heading: section.heading,
      paragraphs: section.paragraphs.filter(isShown),
      bullets: (section.bullets ?? []).filter(isShown),
    }))
    .filter(
      (section) => section.paragraphs.length > 0 || section.bullets.length > 0,
    );
  return (
    <Section id={null} labelledBy={HEADING_ID} tone="surface" spacing="hero">
      <div className="flex max-w-prose flex-col items-start gap-8">
        <Heading level={1} size="display-1" id={HEADING_ID}>
          {content.title}
        </Heading>
        {showDate || showVersion ? (
          <dl className="flex flex-wrap gap-x-8 gap-y-2 text-small text-ink-muted">
            {showDate ? (
              <div className="flex gap-2">
                <dt className="font-semibold">{content.lastChangedLabel}</dt>
                <dd>
                  <CopyText copy={content.lastChanged} />
                </dd>
              </div>
            ) : null}
            {showVersion ? (
              <div className="flex gap-2">
                <dt className="font-semibold">{content.versionLabel}</dt>
                <dd className="tabular-nums">
                  <CopyText copy={content.version} />
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        {isShown(content.body) ? (
          <p className="text-lead text-pretty text-ink-muted">
            <CopyText copy={content.body} />
          </p>
        ) : null}
        {shownSections.map((section, index) => {
          const sectionId = `legal-section-${index + 1}`;
          return (
            <section
              key={section.heading}
              aria-labelledby={sectionId}
              className="flex w-full flex-col gap-4 border-t border-on-ink-muted pt-6"
            >
              <Heading level={2} size="title" id={sectionId}>
                {section.heading}
              </Heading>
              {section.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex} className="text-pretty text-ink-muted">
                  <CopyText copy={paragraph} />
                </p>
              ))}
              {section.bullets.length === 0 ? null : (
                <ul className="flex list-disc flex-col gap-2 pl-6 text-ink-muted">
                  {section.bullets.map((bullet, bIndex) => (
                    <li key={bIndex} className="text-pretty">
                      <CopyText copy={bullet} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
        <TextLink href={content.homeLink.href} weight="strong">
          {content.homeLink.label}
        </TextLink>
      </div>
    </Section>
  );
};
