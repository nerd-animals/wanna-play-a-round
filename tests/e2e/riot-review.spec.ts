import { test, expect } from "@playwright/test";

test("review flow and legacy route isolation", async ({ page, request }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Try interactive review demo" }).click();
  await page.getByRole("button", { name: "Simulate Riot authorization" }).click();
  await page.getByRole("button", { name: "Register scrim request" }).click();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Join queue" }).click();
  await page.getByRole("button", { name: "Simulate automatic matching event" }).click();
  await page.getByRole("button", { name: "Decline" }).click();
  await page.getByRole("button", { name: "Simulate automatic matching event" }).click();
  await page.getByRole("button", { name: "Accept", exact: true }).click();
  await page.getByRole("button", { name: "Simulate opponent acceptance" }).click();
  await expect(page.getByRole("heading", {name:"Confirmed schedule"})).toBeVisible();
  await page.getByRole("button", { name: "Preview reminder" }).click();
  await page.getByRole("button", { name: "Cancel schedule" }).click();
  await expect(page.getByText("Schedule cancelled. No reminder will be sent.")).toBeVisible();
  expect((await request.get("/api/auth/riot/callback?token=example")).status()).toBe(404);
  expect((await request.get("/matches")).status()).toBe(404);
});
