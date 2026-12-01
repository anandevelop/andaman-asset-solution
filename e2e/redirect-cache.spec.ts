/**
 * e2e/redirect-cache.spec.ts
 * ─────────────────────────────────────────────────────────────────────────
 * A redirect saved for an address somebody already opened works at once.
 *
 * The project page caches its 404 (ISR). On 1 Dec 2026 a redirect for
 * /projects/the-residence-prime worked in a language nobody had opened and
 * still answered 404 in the one that had been, until the cache expired.
 * Saving a redirect now clears the cached page at its path.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { PrismaClient } from "@prisma/client";
import { pgAdapter } from "../lib/prisma-adapter";
import { expect, test } from "./harness";
import { signIn } from "./sign-in";
import { PUBLISHED_PROJECTS } from "./fixtures";

test.setTimeout(120_000);

let client: PrismaClient | null = null;
const db = () => (client ??= new PrismaClient({ adapter: pgAdapter(process.env.E2E_DATABASE_URL) }));
test.afterAll(async () => {
  await db().redirect.deleteMany({ where: { fromPath: OLD } });
  await client?.$disconnect();
});

const OLD = "/projects/e2e-renamed-before";
const target = PUBLISHED_PROJECTS[0].slug;

test("a redirect takes over an address that had already answered 404", async ({ page }) => {
  // Opened first, while nothing covers it: a 404, now in the cache.
  const before = await page.goto(`/zh${OLD}`);
  expect(before?.status()).toBe(404);

  await page.goto("/en/login");
  await page.goto("/en/login");
  await signIn(page);
  await expect(page).toHaveURL(/\/admin/);

  await page.goto("/en/admin/seo/urls");
  await page.getByRole("button", { name: "Add redirect" }).click();
  // Pasted the way people paste it: with a language in front.
  await page.getByLabel("From", { exact: true }).fill(`/th${OLD}`);
  await page.getByLabel("To", { exact: true }).fill(`/projects/${target}`);
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect.poll(() => db().redirect.count({ where: { fromPath: OLD } })).toBe(1);

  // The same language as before, straight away.
  await page.goto(`/zh${OLD}`);
  await expect(page).toHaveURL(new RegExp(`/zh/projects/${target}$`));
});
