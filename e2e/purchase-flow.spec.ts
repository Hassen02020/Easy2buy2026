import { test, expect } from "@playwright/test"

// These flows need a live Supabase project (migrations + seed data applied)
// and Stripe test-mode keys to mean anything — they're skipped by default so
// `npm run test:e2e` stays green with no external services configured.
// Run for real with: E2E_LIVE_DATA=1 npm run test:e2e
test.skip(!process.env.E2E_LIVE_DATA, "requires a live Supabase project with seed data + Stripe test keys")

test.describe("Customer purchase flow", () => {
  test("home -> category -> product -> cart -> checkout", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("link", { name: "Voir les packs" }).click()
    await expect(page).toHaveURL(/\/deals/)

    await page.getByRole("link").filter({ hasText: /./ }).first().click()
    await expect(page.getByRole("button", { name: /ajouter au panier/i }).first()).toBeVisible()
    await page.getByRole("button", { name: "Ajouter au panier" }).first().click()

    await page.goto("/cart")
    await expect(page.getByRole("heading", { name: "Your Cart" })).toBeVisible()
    await page.getByRole("link", { name: "Checkout" }).click()
    await expect(page).toHaveURL(/\/checkout/)
  })
})
