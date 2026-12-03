import { expect, test } from "@playwright/test";

test("live backend returns the smallest available room and no match", async ({ page }) => {
  await page.goto("/");
  for (const [size, room, seats] of [["4", "Cedar", "4"], ["5", "Maple", "6"]]) {
    await page.getByLabel("Group size").fill(size);
    const response = page.waitForResponse(r => r.url().endsWith("/api/recommendations") && r.request().method() === "POST");
    await page.getByRole("button", { name: "Find room", exact: true }).click();
    expect((await response).status()).toBe(200);
    await expect(page.getByRole("heading", { name: room })).toBeVisible();
    await expect(page.getByRole("status")).toContainText(`Capacity: ${seats} seats.`);
  }
  await page.getByLabel("Group size").fill("7");
  await page.getByRole("button", { name: "Find room", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("No available room fits your group.");
  await expect(page.getByRole("heading", { name: "Maple" })).toHaveCount(0);
});

test("invalid input is explained without contacting the backend", async ({ page }) => {
  let requests = 0;
  page.on("request", r => { if (r.url().endsWith("/api/recommendations")) requests++; });
  await page.goto("/");
  for (const value of ["0", "13", "2.5", "abc", ""]) {
    await page.getByLabel("Group size").fill(value);
    await page.getByRole("button", { name: "Find room", exact: true }).click();
    await expect(page.getByRole("main").getByRole("alert")).toHaveText("Enter a whole number from 1 to 12.");
    await expect(page.getByLabel("Group size")).toHaveAttribute("aria-invalid", "true");
  }
  expect(requests).toBe(0);
});

test("network failure offers retry, then a fresh search succeeds", async ({ page }) => {
  await page.goto("/");
  await page.route("**/api/recommendations", route => route.abort());
  await page.getByLabel("Group size").fill("4");
  await page.getByRole("button", { name: "Find room", exact: true }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("Please try again.");
  await expect(page.getByRole("button", { name: "Find room", exact: true })).toBeEnabled();
  await page.unroute("**/api/recommendations");
  await page.getByRole("button", { name: "Find room", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Cedar" })).toBeVisible();
});

test("narrow viewport keeps form accessible without page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");
  await page.getByLabel("Group size").fill("4");
  await page.getByLabel("Group size").press("Enter");
  await expect(page.getByRole("heading", { name: "Cedar" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: "test-results/room-search-mobile.png", fullPage: true });
});
