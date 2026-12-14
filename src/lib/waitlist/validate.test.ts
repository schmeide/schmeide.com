import { describe, expect, it } from "vitest";
import {
  BUSINESS_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  validateWaitlist,
} from "./validate";

const valid = {
  name: "Ada",
  email: "ada@example.com",
  business: "A bakery that wants online orders",
  who: "owner",
  message: "",
};

const expectedValid = {
  name: "Ada",
  email: "ada@example.com",
  business: "A bakery that wants online orders",
  who: "owner",
};

describe("validateWaitlist", () => {
  it("accepts a complete entry without an optional message", () => {
    expect(validateWaitlist(valid)).toEqual({ ok: true, value: expectedValid });
  });

  it("trims every field and includes a non-empty message", () => {
    expect(
      validateWaitlist({
        name: "  Ada ",
        email: " ada@example.com  ",
        business: "  A bakery ",
        who: "investor",
        message: "  Looking to learn more.  ",
      }),
    ).toEqual({
      ok: true,
      value: {
        name: "Ada",
        email: "ada@example.com",
        business: "A bakery",
        who: "investor",
        message: "Looking to learn more.",
      },
    });
  });

  it("requires name, email, business and who", () => {
    expect(
      validateWaitlist({
        name: " ",
        email: "",
        business: "  ",
        who: "",
        message: "  ",
      }),
    ).toEqual({
      ok: false,
      error: {
        name: "name_required",
        email: "email_required",
        business: "business_required",
        who: "who_required",
      },
    });
  });

  it("rejects an unknown role", () => {
    expect(validateWaitlist({ ...valid, who: "partner" })).toEqual({
      ok: false,
      error: { who: "who_required" },
    });
  });

  it.each(["ada", "ada@", "ada@example", "a da@example.com", "@example.com"])(
    "rejects the email %s",
    (email) => {
      expect(validateWaitlist({ ...valid, email })).toEqual({
        ok: false,
        error: { email: "email_invalid" },
      });
    },
  );

  it("rejects an email over the maximum length", () => {
    const email = `${"a".repeat(EMAIL_MAX_LENGTH)}@example.com`;
    expect(validateWaitlist({ ...valid, email })).toEqual({
      ok: false,
      error: { email: "email_invalid" },
    });
  });

  it("accepts a name at the maximum length and rejects a longer one", () => {
    expect(
      validateWaitlist({ ...valid, name: "a".repeat(NAME_MAX_LENGTH) }).ok,
    ).toBe(true);
    expect(
      validateWaitlist({ ...valid, name: "a".repeat(NAME_MAX_LENGTH + 1) }),
    ).toEqual({
      ok: false,
      error: { name: "name_too_long" },
    });
  });

  it("accepts a business line at the maximum length", () => {
    const business = "a".repeat(BUSINESS_MAX_LENGTH);
    expect(validateWaitlist({ ...valid, business }).ok).toBe(true);
  });

  it("rejects a business line over the maximum length", () => {
    const business = "a".repeat(BUSINESS_MAX_LENGTH + 1);
    expect(validateWaitlist({ ...valid, business })).toEqual({
      ok: false,
      error: { business: "business_too_long" },
    });
  });

  it("accepts a message at the maximum length and rejects a longer one", () => {
    const exact = "a".repeat(MESSAGE_MAX_LENGTH);
    expect(validateWaitlist({ ...valid, message: exact })).toEqual({
      ok: true,
      value: { ...expectedValid, message: exact },
    });
    expect(
      validateWaitlist({
        ...valid,
        message: "a".repeat(MESSAGE_MAX_LENGTH + 1),
      }),
    ).toEqual({
      ok: false,
      error: { message: "message_too_long" },
    });
  });
});
