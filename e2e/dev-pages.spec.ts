import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const blocking = ["serious", "critical"];

for (const [label, path] of [
  ["the contact page", "/contact/"],
  ["the how-it-works page", "/how-it-works/"],
  ["the examples page", "/examples/"],
  ["the about page", "/about/"],
  ["the pricing page", "/pricing/"],
  ["the acceptable-use page", "/acceptable-use/"],
] as const) {
  for (const width of [1280, 320]) {
    test(`has no serious accessibility violations on ${label} at ${width}px`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .exclude("nextjs-portal")
        .analyze();
      expect(
        results.violations.filter((violation) =>
          blocking.includes(violation.impact ?? ""),
        ),
      ).toEqual([]);
    });
  }
}

test("renders how-it-works with one h1 and one h2 per section", async ({
  page,
}) => {
  await page.goto("/how-it-works/");
  await expect(page.locator("h1")).toHaveCount(1);
  const sections = page.locator("main section");
  const count = await sections.count();
  expect(count).toBeGreaterThanOrEqual(8);
  await expect(page.locator("main section h2")).toHaveCount(count - 1);
  await expect(page.locator("body")).toContainText(
    "When a build fails or an update goes wrong",
  );
});

test("shows the unconfigured message with the keyboard only when no endpoint is set", async ({
  page,
}) => {
  await page.goto("/early-access/");
  const section = page.locator("#early-access");
  await section.locator('input[name="name"]').focus();
  await page.keyboard.type("Ada Example");
  await page.keyboard.press("Tab");
  await page.keyboard.type("ada@example.com");
  await page.keyboard.press("Tab");
  await page.keyboard.type("A bakery that wants online orders");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(section.locator('[role="alert"]')).toContainText(
    /not open yet/i,
  );
  await expect(section.locator('[role="status"]')).toHaveCount(0);
});
