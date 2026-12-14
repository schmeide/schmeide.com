import { err, ok } from "@/lib/result";
import { WAITLIST_ROLES } from "./types";
import type {
  FieldErrors,
  ValidateWaitlist,
  WaitlistError,
  WaitlistInput,
  WaitlistRole,
} from "./types";

export const NAME_MAX_LENGTH = 100;

export const EMAIL_MAX_LENGTH = 254;

export const BUSINESS_MAX_LENGTH = 280;

export const MESSAGE_MAX_LENGTH = 1000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const isWaitlistRole = (value: string): value is WaitlistRole =>
  WAITLIST_ROLES.some((role) => role === value);

const nameError = (name: string): WaitlistError | null => {
  if (name === "") {
    return "name_required";
  }
  return name.length > NAME_MAX_LENGTH ? "name_too_long" : null;
};

const emailError = (email: string): WaitlistError | null => {
  if (email === "") {
    return "email_required";
  }
  if (email.length > EMAIL_MAX_LENGTH) {
    return "email_invalid";
  }
  return EMAIL_PATTERN.test(email) ? null : "email_invalid";
};

const businessError = (business: string): WaitlistError | null => {
  if (business === "") {
    return "business_required";
  }
  return business.length > BUSINESS_MAX_LENGTH ? "business_too_long" : null;
};

const whoError = (who: string): WaitlistError | null =>
  isWaitlistRole(who) ? null : "who_required";

const messageError = (message: string): WaitlistError | null =>
  message.length > MESSAGE_MAX_LENGTH ? "message_too_long" : null;

const collectErrors = (trimmed: WaitlistInput): FieldErrors => {
  const name = nameError(trimmed.name);
  const email = emailError(trimmed.email);
  const business = businessError(trimmed.business);
  const who = whoError(trimmed.who);
  const message = messageError(trimmed.message);
  return {
    ...(name ? { name } : {}),
    ...(email ? { email } : {}),
    ...(business ? { business } : {}),
    ...(who ? { who } : {}),
    ...(message ? { message } : {}),
  };
};

export const validateWaitlist: ValidateWaitlist = (input) => {
  const name = input.name.trim();
  const email = input.email.trim();
  const business = input.business.trim();
  const who = input.who.trim();
  const message = input.message.trim();
  const errors = collectErrors({ name, email, business, who, message });
  if (Object.keys(errors).length > 0 || !isWaitlistRole(who)) {
    return err(errors);
  }
  return ok({
    name,
    email,
    business,
    who,
    ...(message === "" ? {} : { message }),
  });
};
