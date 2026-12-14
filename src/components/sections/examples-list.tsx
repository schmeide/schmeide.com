import { Heading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { SectionIntro } from "@/components/layout/section-intro";
import { Stack } from "@/components/layout/stack";
import { Card } from "@/components/ui/card";
import { CopyText } from "@/components/ui/copy-text";
import { RoundedImage } from "@/components/ui/rounded-image";
import type { ExampleItem, ExamplesPageContent } from "@/content";
import { isShown } from "@/lib/copy";

export type ExamplesListProps = {
  readonly content: ExamplesPageContent;
};

const EXAMPLES_HEADING_ID = "examples-heading";

const STORIES_HEADING_ID = "stories-heading";

type ExampleScreenshotsProps = {
  readonly screenshots: ExampleItem["screenshots"];
};

const ExampleScreenshots = ({ screenshots }: ExampleScreenshotsProps) => {
  if ("kind" in screenshots) {
    return isShown(screenshots) ? (
      <p className="max-w-prose text-ink-muted">
        <CopyText copy={screenshots} />
      </p>
    ) : null;
  }
  return screenshots.length === 0 ? null : (
    <ul role="list" className="grid gap-6 md:grid-cols-2">
      {screenshots.map((image) => (
        <li key={image.name}>
          <RoundedImage
            image={image}
            sizes="(min-width: 768px) 520px, 100vw"
            radius="card"
            priority={false}
          />
        </li>
      ))}
    </ul>
  );
};

type ExampleMeasuredProps = {
  readonly heading: string;
  readonly note: string;
  readonly measured: ExampleItem["measured"];
};

const ExampleMeasured = ({ heading, note, measured }: ExampleMeasuredProps) => {
  if (measured === null) {
    return null;
  }
  if ("kind" in measured) {
    return isShown(measured) ? (
      <p className="max-w-prose text-ink-muted">
        <CopyText copy={measured} />
      </p>
    ) : null;
  }
  const shownFacts = measured.filter((fact) => isShown(fact.value));
  return shownFacts.length === 0 ? null : (
    <div className="flex flex-col gap-3 border-t border-on-ink-muted pt-5">
      <p className="text-label font-bold text-ink-muted uppercase">{heading}</p>
      <dl className="grid gap-4 sm:grid-cols-3">
        {shownFacts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1">
            <dt className="text-small text-ink-muted">{fact.label}</dt>
            <dd className="text-lead font-bold tabular-nums">
              <CopyText copy={fact.value} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-small text-ink-muted">{note}</p>
    </div>
  );
};

export const ExamplesList = ({ content }: ExamplesListProps) => {
  const examples = content.examples.filter(
    (item) => isShown(item.askedFor) && isShown(item.built),
  );
  const stories = content.stories.filter(isShown);
  return (
    <>
      {examples.length === 0 ? null : (
        <Section
          id={null}
          labelledBy={EXAMPLES_HEADING_ID}
          tone="mint"
          spacing="regular"
        >
          <Stack gap="section">
            <SectionIntro
              id={EXAMPLES_HEADING_ID}
              heading={content.examplesHeading}
              lead={null}
              tone="light"
              size="display-2"
            />
            <ul role="list" className="flex flex-col gap-8">
              {examples.map((item) => (
                <li key={item.id}>
                  <Card tone="surface" radius="panel" padding="roomy">
                    <div className="flex flex-col gap-6">
                      <Heading level={3} size="display-panel" id={null}>
                        {item.title}
                      </Heading>
                      <dl className="grid gap-6 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <dt className="text-label font-bold text-ink-muted uppercase">
                            {content.askedForLabel}
                          </dt>
                          <dd className="max-w-prose text-ink-muted">
                            <CopyText copy={item.askedFor} />
                          </dd>
                        </div>
                        <div className="flex flex-col gap-2">
                          <dt className="text-label font-bold text-ink-muted uppercase">
                            {content.builtLabel}
                          </dt>
                          <dd className="max-w-prose text-ink-muted">
                            <CopyText copy={item.built} />
                          </dd>
                        </div>
                      </dl>
                      <ExampleScreenshots screenshots={item.screenshots} />
                      <ExampleMeasured
                        heading={content.measuredHeading}
                        note={content.measuredNote}
                        measured={item.measured}
                      />
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </Stack>
        </Section>
      )}
      {stories.length === 0 ? null : (
        <Section
          id={null}
          labelledBy={STORIES_HEADING_ID}
          tone="surface"
          spacing={examples.length === 0 ? "joined" : "regular"}
        >
          <Stack gap="section">
            <SectionIntro
              id={STORIES_HEADING_ID}
              heading={content.storiesHeading}
              lead={content.storiesLead}
              tone="light"
              size="display-2"
            />
            <ul role="list" className="grid gap-5 md:grid-cols-2">
              {stories.map((story, index) => (
                <li key={index}>
                  <Card tone="ink" radius="card" padding="regular">
                    <p className="max-w-prose text-on-ink-muted">
                      <CopyText copy={story} />
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </Stack>
        </Section>
      )}
    </>
  );
};
