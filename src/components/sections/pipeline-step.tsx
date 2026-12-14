import { Heading } from "@/components/layout/heading";
import { Card } from "@/components/ui/card";
import { StepBadge } from "@/components/ui/step-badge";
import type { PipelineStep as PipelineStepContent } from "@/content";
import { StepChecks, StepRoleList } from "./step-parts";

export type PipelineStepLabels = {
  readonly owner: string;
  readonly we: string;
  readonly checks: string;
};

export type PipelineStepProps = {
  readonly step: PipelineStepContent;
  readonly number: number;
  readonly labels: PipelineStepLabels;
};

export const PipelineStep = ({ step, number, labels }: PipelineStepProps) => (
  <li data-reveal className="flex flex-col">
    <Card
      tone={step.isApprovalGate ? "ink" : "surface"}
      radius="card"
      padding="regular"
    >
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
          <StepBadge>{number}</StepBadge>
          <div className="flex flex-col gap-2">
            <Heading level={4} size="title" id={null}>
              {step.title}
            </Heading>
            <p
              className={
                step.isApprovalGate ? "text-on-ink-muted" : "text-ink-muted"
              }
            >
              {step.description}
            </p>
          </div>
        </div>
        <StepRoleList
          ownerLabel={labels.owner}
          weLabel={labels.we}
          ownerDoes={step.ownerDoes}
          weDo={step.weDo}
          inverted={step.isApprovalGate}
        />
      </div>
    </Card>
    <div className="ml-11 flex min-h-8 flex-col gap-2 border-l-2 border-ink py-5 pl-6 sm:ml-13">
      {step.checks.length === 0 ? null : (
        <StepChecks
          label={labels.checks}
          checks={step.checks}
          badgeTone="surface"
        />
      )}
    </div>
  </li>
);
