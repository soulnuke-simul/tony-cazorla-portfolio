import { expect, test } from "@playwright/test";

const routes = [
  ["/", "I turn data into decisions."],
  ["/about", "Building with data."],
  ["/projects", "Things I've built."],
  ["/skills", "The tools I work with."],
  ["/blog", "Thoughts on data."],
  ["/contact", "Let's build something useful together."],
] as const;

for (const [route, heading] of routes) {
  test(`${route} renders its primary heading`, async ({ page }) => {
    await page.goto(route);
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);
  });
}

test("project filtering updates visible cards", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Analytics" }).click();
  await expect(
    page.getByRole("heading", { name: "Customer Behavior Analytics" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Real-Time Sales Analytics Pipeline" }),
  ).toHaveCount(0);
});

test("mobile navigation is keyboard accessible", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile project only");
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Open navigation" });
  await menuButton.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("navigation", { name: "Primary navigation" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
});

test("blog article includes highlighted code", async ({ page }) => {
  await page.goto("/blog/building-scalable-data-pipelines");
  await expect(page.locator("pre code")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Start with the operating contract" }),
  ).toBeVisible();
});
