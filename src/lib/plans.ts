export const PLAN_IDS = ["starter", "business"] as const;

export type PlanId = (typeof PLAN_IDS)[number];

export const isPlanId = (value: string): value is PlanId =>
  PLAN_IDS.some((id) => id === value);
