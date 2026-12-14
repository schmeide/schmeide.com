import { Heading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { SectionIntro } from "@/components/layout/section-intro";
import { Stack } from "@/components/layout/stack";
import { Card } from "@/components/ui/card";
import { CopyText } from "@/components/ui/copy-text";
import { RoundedImage } from "@/components/ui/rounded-image";
import { StepBadge } from "@/components/ui/step-badge";
import type { HowItWorksContent, HowItWorksPageContent } from "@/content";
import { isShown } from "@/lib/copy";
import type { ImageSlot } from "@/lib/images/types";
import type { Placeholder } from "@/lib/placeholder";
import { StepChecks, StepRoleList } from "./step-parts";

export type HowItWorksStepsProps = {
  readonly howItWorks: HowItWorksContent;
  readonly page: HowItWorksPageContent;
};

const RECOVERY_HEADING_ID = "recovery-heading";

type StepScreenshotProps = {
  readonly slot: ImageSlot | Placeholder | null;
};

const StepScreenshot = ({ slot }: StepScreenshotProps) => {
  if (slot === null) {
    return null;
  }
  if ("kind" in slot) {
    return isShown(slot) ? (
      <p className="max-w-prose text-ink-muted">
        <CopyText copy={slot} />
      </p>
    ) : null;
  }
  return (
    <RoundedImage
      image={slot}
      sizes="(min-width: 1024px) 1024px, 100vw"
      radius="panel"
      priority={false}
    />
  );
};

export const HowItWorksSteps = ({ howItWorks, page }: HowItWorksStepsProps) => (
  <>
    {howItWorks.steps.map((step, index) => {
      const tone = index % 2 === 0 ? "mint" : "surface";
      const headingId = `step-${step.id}-heading`;
      const phase = howItWorks.phases.find((item) => item.id === step.phase);
      const detail = page.stepDetails.find((item) => item.stepId === step.id);
      const cardTone = step.isApprovalGate
        ? "ink"
        : tone === "mint"
          ? "surface"
          : "mint";
      return (
        <Section
          key={step.id}
          id={null}
          labelledBy={headingId}
          tone={tone}
          spacing="regular"
        >
          <Stack gap="loose">
            <div className="flex flex-col gap-5">
              {phase === undefined ? null : (
                <p className="text-label font-bold text-ink-muted uppercase">
                  {phase.title}
                </p>
              )}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
                <StepBadge>{index + 1}</StepBadge>
                <Heading level={2} size="display-panel" id={headingId}>
                  {step.title}
                </Heading>
              </div>
              <p className="max-w-prose text-lead text-ink-muted">
                {step.description}
              </p>
              {detail !== undefined && isShown(detail.detail) ? (
                <p className="max-w-prose text-ink-muted">
                  <CopyText copy={detail.detail} />
                </p>
              ) : null}
            </div>
            <Card tone={cardTone} radius="card" padding="regular">
              <StepRoleList
                ownerLabel={howItWorks.ownerLabel}
                weLabel={howItWorks.weLabel}
                ownerDoes={step.ownerDoes}
                weDo={step.weDo}
                inverted={step.isApprovalGate}
              />
            </Card>
            {step.checks.length === 0 ? null : (
              <div className="flex flex-col gap-2">
                <StepChecks
                  label={howItWorks.checksLabel}
                  checks={step.checks}
                  badgeTone={tone === "mint" ? "surface" : "mint"}
                />
              </div>
            )}
            <StepScreenshot slot={detail?.screenshot ?? null} />
          </Stack>
        </Section>
      );
    })}
    <Section
      id={null}
      labelledBy={RECOVERY_HEADING_ID}
      tone="ink"
      spacing="regular"
    >
      <Stack gap="section">
        <SectionIntro
          id={RECOVERY_HEADING_ID}
          heading={page.recovery.heading}
          lead={page.recovery.lead}
          tone="ink"
          size="display-2"
        />
        <ul role="list" className="grid gap-x-14 sm:grid-cols-2">
          {page.recovery.points.map((point) => (
            <li
              key={point.title}
              className="flex flex-col gap-2 border-t border-on-ink-muted py-7"
            >
              <Heading level={3} size="title" id={null}>
                {point.title}
              </Heading>
              <p className="max-w-prose text-on-ink-muted">
                <CopyText copy={point.body} />
              </p>
            </li>
          ))}
        </ul>
      </Stack>
    </Section>
  </>
);
