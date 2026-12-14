import { Heading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { SectionIntro } from "@/components/layout/section-intro";
import { Stack } from "@/components/layout/stack";
import { ButtonLink } from "@/components/ui/button-link";
import { Card } from "@/components/ui/card";
import { CheckIcon } from "@/components/ui/check-icon";
import { CopyText } from "@/components/ui/copy-text";
import type { LinkContent, PricingPageContent } from "@/content";
import { isShown } from "@/lib/copy";
import type { PlanId } from "@/lib/plans";

export type PricingOverviewProps = {
  readonly content: PricingPageContent;
  readonly planCtas: Readonly<Record<PlanId, LinkContent>>;
};

const HOW_HEADING_ID = "how-pricing-works-heading";

const PLANS_HEADING_ID = "plans-heading";

export const PricingOverview = ({
  content,
  planCtas,
}: PricingOverviewProps) => (
  <>
    <Section
      id={null}
      labelledBy={HOW_HEADING_ID}
      tone="mint"
      spacing="regular"
    >
      <Stack gap="section">
        <SectionIntro
          id={HOW_HEADING_ID}
          heading={content.howPricingWorksHeading}
          lead={null}
          tone="light"
          size="display-2"
        />
        <ul role="list" className="grid gap-6 md:grid-cols-3">
          {content.howPricingWorksPoints.map((point) => (
            <li key={point.title}>
              <Card tone="surface" radius="card" padding="regular">
                <div className="flex flex-col gap-2">
                  <Heading level={3} size="title" id={null}>
                    {point.title}
                  </Heading>
                  <p className="max-w-prose text-ink-muted">
                    <CopyText copy={point.body} />
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
        {isShown(content.failedBuildNote) ? (
          <Card tone="surface" radius="card" padding="regular">
            <p className="max-w-prose text-lead">
              <CopyText copy={content.failedBuildNote} />
            </p>
          </Card>
        ) : null}
      </Stack>
    </Section>
    <Section
      id={null}
      labelledBy={PLANS_HEADING_ID}
      tone="surface"
      spacing="regular"
    >
      <Stack gap="section">
        <SectionIntro
          id={PLANS_HEADING_ID}
          heading={content.plansHeading}
          lead={null}
          tone="light"
          size="display-2"
        />
        <ul role="list" className="grid gap-6 md:grid-cols-2">
          {content.plans.map((plan) => {
            const summaryShown = isShown(plan.summary);
            const priceShown = isShown(plan.price);
            const includedShown = plan.included.filter(isShown);
            const beyondShown = isShown(plan.beyondAllowance);
            const hasDetails =
              priceShown || includedShown.length > 0 || beyondShown;
            const cta = planCtas[plan.id];
            return (
              <li key={plan.id}>
                <Card tone="mint" radius="panel" padding="roomy">
                  <div className="flex h-full flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <Heading level={3} size="display-panel" id={null}>
                        {plan.name}
                      </Heading>
                      {summaryShown ? (
                        <p className="max-w-prose text-ink-muted">
                          <CopyText copy={plan.summary} />
                        </p>
                      ) : null}
                    </div>
                    {hasDetails ? (
                      <dl className="flex flex-col gap-4 border-t border-on-ink-muted pt-5">
                        {priceShown ? (
                          <div className="flex flex-col gap-1">
                            <dt className="text-label font-bold text-ink-muted uppercase">
                              {content.priceLabel}
                            </dt>
                            <dd className="text-title font-bold tabular-nums">
                              <CopyText copy={plan.price} />
                            </dd>
                          </div>
                        ) : null}
                        {includedShown.length > 0 ? (
                          <div className="flex flex-col gap-2">
                            <dt className="text-label font-bold text-ink-muted uppercase">
                              {content.includedLabel}
                            </dt>
                            <dd>
                              <ul role="list" className="flex flex-col gap-2">
                                {includedShown.map((item, index) => (
                                  <li
                                    key={index}
                                    className="flex items-start gap-2 text-ink-muted"
                                  >
                                    <span className="pt-1">
                                      <CheckIcon />
                                    </span>
                                    <span>
                                      <CopyText copy={item} />
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                        ) : null}
                        {beyondShown ? (
                          <div className="flex flex-col gap-1">
                            <dt className="text-label font-bold text-ink-muted uppercase">
                              {content.beyondLabel}
                            </dt>
                            <dd className="max-w-prose text-small text-ink-muted">
                              <CopyText copy={plan.beyondAllowance} />
                            </dd>
                          </div>
                        ) : null}
                      </dl>
                    ) : null}
                    <div className="mt-auto pt-2">
                      <ButtonLink
                        href={cta.href}
                        variant="primary"
                        size="large"
                      >
                        {cta.label}
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </Stack>
    </Section>
  </>
);
