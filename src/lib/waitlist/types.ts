import type { Result } from "@/lib/result";
import type { StartingPointId } from "@/lib/starting-points";

export const WAITLIST_ROLES = ["owner", "investor", "other"] as const;

export type WaitlistRole = (typeof WAITLIST_ROLES)[number];

export type WaitlistField = "name" | "email" | "business" | "who" | "message";

export type WaitlistInput = Readonly<Record<WaitlistField, string>>;

export type WaitlistEntry = {
  readonly name: string;
  readonly email: string;
  readonly business: string;
  readonly who: WaitlistRole;
  readonly message?: string;
  readonly startingPoint?: StartingPointId;
};

export type WaitlistError =
  | "name_required"
  | "name_too_long"
  | "email_required"
  | "email_invalid"
  | "business_required"
  | "business_too_long"
  | "who_required"
  | "message_too_long";

export type FieldErrors = Readonly<
  Partial<Record<WaitlistField, WaitlistError>>
>;

export type ValidateWaitlist = (
  input: WaitlistInput,
) => Result<WaitlistEntry, FieldErrors>;

export type SubmitResult =
  | { readonly status: "saved" }
  | { readonly status: "unconfigured" }
  | { readonly status: "failed"; readonly reason: "network" | "rejected" };

export type WaitlistAdapter = (entry: WaitlistEntry) => Promise<SubmitResult>;

export type SubmitWaitlist = WaitlistAdapter;
