import { describe, expect, it } from "vitest";
import {
  GO_CONTRACT,
  appHref,
  isAnchorHref,
  isExternalHref,
  isPlainHref,
  toHomeHref,
} from "./href";

describe("isAnchorHref", () => {
  it("accepts an in-page anchor", () => {
    expect(isAnchorHref("#early-access")).toBe(true);
  });

  it("rejects a page path", () => {
    expect(isAnchorHref("/privacy/")).toBe(false);
  });
});

describe("isPlainHref", () => {
  it("accepts an anchor and an address on another site", () => {
    expect(isPlainHref("#how")).toBe(true);
    expect(isExternalHref("https://app.example/sign-in")).toBe(true);
    expect(isPlainHref("https://app.example/sign-in")).toBe(true);
  });

  it("rejects a page path and a home-page anchor", () => {
    expect(isPlainHref("/early-access/")).toBe(false);
    expect(isPlainHref("/#how")).toBe(false);
  });
});

describe("toHomeHref", () => {
  it("points an anchor at the home page", () => {
    expect(toHomeHref("#how")).toBe("/#how");
  });

  it("leaves a page path alone", () => {
    expect(toHomeHref("/terms/")).toBe("/terms/");
  });
});

describe("appHref", () => {
  const app = "https://app.example";

  it("builds the sign-in address", () => {
    expect(appHref(app, { name: "signIn" })).toBe(
      "https://app.example/sign-in",
    );
  });

  it("builds the sign-up address without a plan", () => {
    expect(appHref(app, { name: "signUp" })).toBe(
      "https://app.example/sign-up",
    );
  });

  it("carries a plan on sign-up", () => {
    expect(appHref(app, { name: "signUp", plan: "starter" })).toBe(
      "https://app.example/sign-up?plan=starter",
    );
  });

  it("keeps the /go contract matching the app", () => {
    expect(GO_CONTRACT).toEqual({
      path: "/go",
      params: { plan: "plan", intent: "intent", idea: "idea" },
      intents: ["describe", "pricing", "sign-in"],
      ideaMaxLength: 2000,
    });
  });

  it("builds /go with no options", () => {
    expect(appHref(app, { name: "go" })).toBe("https://app.example/go");
  });

  it("puts plan and intent in the query string of /go", () => {
    expect(appHref(app, { name: "go", plan: "starter" })).toBe(
      "https://app.example/go?plan=starter",
    );
    expect(appHref(app, { name: "go", intent: "sign-in" })).toBe(
      "https://app.example/go?intent=sign-in",
    );
    expect(
      appHref(app, { name: "go", plan: "business", intent: "pricing" }),
    ).toBe("https://app.example/go?plan=business&intent=pricing");
  });

  it("puts idea only in the fragment of /go and trims whitespace", () => {
    const url = new URL(
      appHref(app, {
        name: "go",
        intent: "describe",
        idea: "  Online cake orders  ",
      }),
    );
    expect(url.pathname).toBe("/go");
    expect(url.searchParams.get("intent")).toBe("describe");
    expect(url.searchParams.get("idea")).toBeNull();
    expect(url.hash).toBe("#idea=Online+cake+orders");
  });

  it("drops an empty or whitespace-only idea", () => {
    expect(appHref(app, { name: "go", idea: "   " })).toBe(
      "https://app.example/go",
    );
  });

  it("keeps an idea at the 2000-character limit and drops a longer one", () => {
    const exact = "a".repeat(GO_CONTRACT.ideaMaxLength);
    const over = "a".repeat(GO_CONTRACT.ideaMaxLength + 1);
    expect(appHref(app, { name: "go", idea: exact })).toBe(
      `https://app.example/go#idea=${exact}`,
    );
    expect(appHref(app, { name: "go", idea: over })).toBe(
      "https://app.example/go",
    );
  });
});
