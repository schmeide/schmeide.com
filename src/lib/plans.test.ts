import { describe, expect, it } from "vitest";
import { PLAN_IDS, isPlanId } from "./plans";

describe("plans", () => {
  it("lists the shared plan ids", () => {
    expect(PLAN_IDS).toEqual(["starter", "business"]);
  });

  it("recognizes known plan ids and rejects unknown ones", () => {
    expect(isPlanId("starter")).toBe(true);
    expect(isPlanId("business")).toBe(true);
    expect(isPlanId("enterprise")).toBe(false);
    expect(isPlanId("")).toBe(false);
  });
});
