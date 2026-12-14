"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { buttonClass } from "@/components/ui/button-styles";
import type { WaitlistFormContent } from "@/content";
import { cx } from "@/lib/cx";
import { startingPointFrom } from "@/lib/starting-points";
import { submitWaitlist } from "@/lib/waitlist/submit";
import { WAITLIST_ROLES } from "@/lib/waitlist/types";
import type {
  FieldErrors,
  SubmitResult,
  WaitlistField,
  WaitlistInput,
} from "@/lib/waitlist/types";
import { validateWaitlist } from "@/lib/waitlist/validate";

export type WaitlistFormProps = {
  readonly content: WaitlistFormContent;
};

type Status = "idle" | "submitting" | SubmitResult["status"];

type FormState = {
  readonly status: Status;
  readonly errors: FieldErrors;
};

type TextFieldSpec = {
  readonly name: "name" | "email" | "business";
  readonly type: "text" | "email";
  readonly autoComplete: "name" | "email" | "organization-title";
};

const HONEYPOT_NAME = "website";

const TEXT_FIELDS: readonly TextFieldSpec[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "business", type: "text", autoComplete: "organization-title" },
];

const FIELD_ORDER: readonly WaitlistField[] = [
  "name",
  "email",
  "business",
  "who",
  "message",
];

const INITIAL: FormState = { status: "idle", errors: {} };

const readText = (data: FormData, name: string): string => {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
};

const readInput = (data: FormData): WaitlistInput => ({
  name: readText(data, "name"),
  email: readText(data, "email"),
  business: readText(data, "business"),
  who: readText(data, "who"),
  message: readText(data, "message"),
});

const firstInvalid = (errors: FieldErrors): WaitlistField | null =>
  FIELD_ORDER.find((field) => errors[field] !== undefined) ?? null;

const focusField = (form: HTMLFormElement, name: WaitlistField): void => {
  const field = form.querySelector(`[name="${name}"]`);
  if (field instanceof HTMLElement) {
    field.focus();
  }
};

const messageFor = (
  status: Status,
  content: WaitlistFormContent,
): string | null => {
  if (status === "unconfigured") {
    return content.unconfigured;
  }
  return status === "failed" ? content.failed : null;
};

export const WaitlistForm = ({ content }: WaitlistFormProps) => {
  const [state, setState] = useState<FormState>(INITIAL);
  const savedRef = useRef<HTMLParagraphElement>(null);
  const submitting = state.status === "submitting";
  const message = messageFor(state.status, content);
  const whoError = state.errors.who;
  const whoErrorId = "waitlist-who-error";
  const messageError = state.errors.message;
  const messageExample = content.fields.message.example;
  const messageErrorId = "waitlist-message-error";
  const messageHintId = "waitlist-message-hint";

  useEffect(() => {
    if (state.status === "saved") {
      savedRef.current?.focus();
    }
  }, [state.status]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    if (readText(data, HONEYPOT_NAME) !== "") {
      setState({ status: "saved", errors: {} });
      return;
    }
    const validated = validateWaitlist(readInput(data));
    if (!validated.ok) {
      setState({ status: "idle", errors: validated.error });
      const invalid = firstInvalid(validated.error);
      if (invalid !== null) {
        focusField(form, invalid);
      }
      return;
    }
    setState({ status: "submitting", errors: {} });
    const start = startingPointFrom(window.location.search);
    const result = await submitWaitlist(
      start === null
        ? validated.value
        : { ...validated.value, startingPoint: start },
    );
    setState({ status: result.status, errors: {} });
  };

  if (state.status === "saved") {
    return (
      <p
        ref={savedRef}
        tabIndex={-1}
        role="status"
        className="self-center text-title font-bold"
      >
        {content.saved}
      </p>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <noscript>
        <p className="rounded-input bg-butter px-4 py-3 font-semibold text-ink">
          {content.needsJavaScript}
        </p>
      </noscript>
      {TEXT_FIELDS.map((field) => {
        const error = state.errors[field.name];
        const example = content.fields[field.name].example;
        const errorId = `waitlist-${field.name}-error`;
        const hintId = `waitlist-${field.name}-hint`;
        return (
          <div key={field.name} className="flex flex-col gap-1.5">
            <label htmlFor={`waitlist-${field.name}`} className="font-semibold">
              {content.fields[field.name].label}
            </label>
            {example === null ? null : (
              <p id={hintId} className="text-small text-on-ink-muted">
                {example}
              </p>
            )}
            <input
              id={`waitlist-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required
              aria-invalid={error !== undefined}
              aria-describedby={
                cx(error && errorId, example !== null && hintId) || undefined
              }
              className={cx(
                "min-h-11 rounded-input border-2 bg-surface px-4 py-3 text-body text-ink",
                error ? "border-butter" : "border-surface",
              )}
            />
            {error === undefined ? null : (
              <p id={errorId} className="font-semibold text-butter">
                {content.errors[error]}
              </p>
            )}
          </div>
        );
      })}
      <fieldset className="flex flex-col gap-2">
        <legend id="waitlist-who-legend" className="font-semibold">
          {content.fields.who.label}
        </legend>
        <div
          role="radiogroup"
          aria-labelledby="waitlist-who-legend"
          aria-invalid={whoError !== undefined}
          aria-describedby={whoError ? whoErrorId : undefined}
          className="flex flex-col gap-1"
        >
          {WAITLIST_ROLES.map((role) => (
            <label
              key={role}
              className="flex min-h-11 cursor-pointer items-center gap-3 text-surface"
            >
              <input
                type="radio"
                name="who"
                value={role}
                required
                aria-describedby={whoError ? whoErrorId : undefined}
                className="size-5 shrink-0 accent-butter"
              />
              <span>{content.roles[role]}</span>
            </label>
          ))}
        </div>
        {whoError === undefined ? null : (
          <p id={whoErrorId} className="font-semibold text-butter">
            {content.errors[whoError]}
          </p>
        )}
      </fieldset>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="waitlist-message" className="font-semibold">
          {content.fields.message.label}
        </label>
        {messageExample === null ? null : (
          <p id={messageHintId} className="text-small text-on-ink-muted">
            {messageExample}
          </p>
        )}
        <textarea
          id="waitlist-message"
          name="message"
          rows={3}
          aria-invalid={messageError !== undefined}
          aria-describedby={
            cx(
              messageError && messageErrorId,
              messageExample !== null && messageHintId,
            ) || undefined
          }
          className={cx(
            "min-h-24 rounded-input border-2 bg-surface px-4 py-3 text-body text-ink",
            messageError ? "border-butter" : "border-surface",
          )}
        />
        {messageError === undefined ? null : (
          <p id={messageErrorId} className="font-semibold text-butter">
            {content.errors[messageError]}
          </p>
        )}
      </div>
      <div aria-hidden="true" className="hidden">
        <label htmlFor="waitlist-website">{content.honeypotLabel}</label>
        <input
          id="waitlist-website"
          name={HONEYPOT_NAME}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <button
        type="submit"
        aria-disabled={submitting}
        className={cx(
          buttonClass("butter", "regular"),
          "cursor-pointer self-start aria-disabled:cursor-progress aria-disabled:opacity-60",
        )}
      >
        {submitting ? content.submittingLabel : content.submitLabel}
      </button>
      <p role="alert" className="font-semibold text-butter empty:hidden">
        {message}
      </p>
    </form>
  );
};
