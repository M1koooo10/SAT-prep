import { test, expect } from "@playwright/test";
test("landing preview and guest practice persist across reloads", async ({
  page,
}) => {
  page.on("pageerror", (err) => console.error(err));
  await page.goto("/");
  await page.getByRole("radio").nth(1).check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByRole("status")).toContainText("Correct");
  await page.getByRole("link", { name: "Start learning" }).click();
  await expect(
    page.getByRole("heading", { name: "Dashboard", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Question Bank" }).click();
  await page.getByLabel("Numerical response").fill("6");
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByRole("status")).toContainText("Correct");
  await page.reload();
  await page.getByLabel("Activity", { exact: true }).selectOption("Answered");
  await expect(page.getByText("1 matching questions")).toBeVisible();
});
test("checkpoint survives reload, disables tutor and submits a report", async ({
  page,
}) => {
  await page.goto("/studio/tests");
  await page.getByLabel("Sections").selectOption("Math");
  await page.getByRole("button", { name: "Start checkpoint" }).click();
  await page
    .getByRole("button", { name: "Mark for review", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Marked for review" }),
  ).toBeVisible();
  await page.goto("/studio/tutor");
  await expect(page.getByText(/paused during your active/)).toBeVisible();
  await page.goto("/studio/tests");
  for (let i = 0; i < 2; i++) {
    await page.getByRole("button", { name: "Question 4", exact: true }).click();
    await page.getByRole("button", { name: "Review module" }).click();
    await page.getByRole("button", { name: "Submit module" }).click();
  }
  await expect(
    page.getByRole("heading", { name: "Practice results" }),
  ).toBeVisible();
  await expect(
    page.getByText("0 correct · 8 incorrect or omitted"),
  ).toBeVisible();
});
test("guest account explains configuration and private endpoint rejects anonymous deletion", async ({
  page,
  request,
}) => {
  await page.goto("/account");
  await expect(
    page.getByRole("link", { name: "Open guest workspace" }),
  ).toBeVisible();
  expect((await request.delete("/api/account")).status()).toBe(401);
  expect(
    (
      await request.post("/api/tutor", {
        data: { question: "Test", subject: "Math" },
      })
    ).status(),
  ).toBe(401);
});
