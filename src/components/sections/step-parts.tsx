import { CheckIcon } from "@/components/ui/check-icon";
import { cx } from "@/lib/cx";

export type StepRoleListProps = {
  readonly ownerLabel: string;
  readonly weLabel: string;
  readonly ownerDoes: string;
  readonly weDo: string;
  readonly inverted: boolean;
};

type RoleProps = {
  readonly label: string;
  readonly text: string;
  readonly inverted: boolean;
};

const Role = ({ label, text, inverted }: RoleProps) => (
  <div className="flex flex-col gap-1">
    <dt className="text-label font-bold uppercase">{label}</dt>
    <dd
      className={cx(
        "text-small",
        inverted ? "text-on-ink-muted" : "text-ink-muted",
      )}
    >
      {text}
    </dd>
  </div>
);

export const StepRoleList = ({
  ownerLabel,
  weLabel,
  ownerDoes,
  weDo,
  inverted,
}: StepRoleListProps) => (
  <dl className="grid content-start gap-5 sm:grid-cols-2 sm:gap-8">
    <Role label={ownerLabel} text={ownerDoes} inverted={inverted} />
    <Role label={weLabel} text={weDo} inverted={inverted} />
  </dl>
);

export type StepChecksProps = {
  readonly label: string;
  readonly checks: readonly string[];
  readonly badgeTone: "surface" | "mint";
};

const badgeTones = {
  surface: "bg-surface",
  mint: "bg-mint",
} as const;

export const StepChecks = ({ label, checks, badgeTone }: StepChecksProps) => (
  <>
    <p className="text-label font-bold text-ink-muted uppercase">{label}</p>
    <ul role="list" className="flex flex-wrap gap-2">
      {checks.map((check) => (
        <li
          key={check}
          className={cx(
            "inline-flex items-center gap-2 rounded-badge px-4 py-2 text-small font-semibold",
            badgeTones[badgeTone],
          )}
        >
          <CheckIcon />
          {check}
        </li>
      ))}
    </ul>
  </>
);
