/**
 * tests/redirect-cache.test.ts
 *
 * A redirect saved for a path somebody already opened must take effect at
 * once. The detail pages cache their 404 (ISR), so /th/projects/old kept
 * answering "not found" after a redirect for it was saved, while /en —
 * never opened — redirected (1 Dec 2026). Every change to a redirect now
 * clears the cached page at its path in all four languages.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";

const revalidatePath = vi.hoisted(() => vi.fn());
vi.mock("next/cache", () => ({ revalidatePath }));
vi.mock("@/lib/admin/guard", () => ({ requireAdminAction: async () => ({ id: "u1" }) }));
const prismaMock = vi.hoisted(() => ({
  redirect: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
  notFoundHit: { deleteMany: vi.fn() },
}));
vi.mock("@/lib/prisma", () => ({ prisma: prismaMock }));

import { localizedPaths } from "@/lib/redirect-paths";

const ALL = (path: string) => ["/en", "/th", "/zh", "/ru"].map((l) => `${l}${path}`);
const cleared = () => revalidatePath.mock.calls.map(([path]) => path);

beforeEach(() => {
  vi.clearAllMocks();
  prismaMock.redirect.findMany.mockResolvedValue([]);
  prismaMock.redirect.create.mockResolvedValue({});
  prismaMock.redirect.update.mockResolvedValue({ fromPath: "/projects/old" });
  prismaMock.redirect.delete.mockResolvedValue({ fromPath: "/projects/old" });
  prismaMock.notFoundHit.deleteMany.mockResolvedValue({ count: 0 });
});

describe("localizedPaths", () => {
  it("lists the path in every language, however it was written", () => {
    expect(localizedPaths("/th/projects/old/")).toEqual(ALL("/projects/old"));
    expect(localizedPaths("/")).toEqual(["/en", "/th", "/zh", "/ru"]);
  });
});

describe("saving a redirect clears the cached page it covers", () => {
  const input = {
    fromPath: "/th/projects/the-residence-prime",
    toPath: "/projects/residence-prime",
    statusCode: 301,
    isActive: true,
    note: null,
    expiresAt: null,
  };

  it("on create, in all four languages", async () => {
    const { createRedirect } = await import("@/app/[locale]/admin/(growth)/seo/urls/actions");
    expect(await createRedirect("th", input)).toEqual({ ok: true });
    expect(cleared()).toEqual(expect.arrayContaining(ALL("/projects/the-residence-prime")));
  });

  it("on edit, the old path as well as the new one", async () => {
    prismaMock.redirect.findUnique.mockResolvedValue({ fromPath: "/projects/older" });
    const { updateRedirect } = await import("@/app/[locale]/admin/(growth)/seo/urls/actions");
    await updateRedirect("th", "r1", input);
    expect(cleared()).toEqual(
      expect.arrayContaining([...ALL("/projects/the-residence-prime"), ...ALL("/projects/older")]),
    );
  });

  it("on switching off and on deleting", async () => {
    const { setRedirectActive, deleteRedirect } = await import("@/app/[locale]/admin/(growth)/seo/urls/actions");
    await setRedirectActive("th", "r1", false);
    expect(cleared()).toEqual(expect.arrayContaining(ALL("/projects/old")));
    revalidatePath.mockClear();
    await deleteRedirect("th", "r1");
    expect(cleared()).toEqual(expect.arrayContaining(ALL("/projects/old")));
  });
});
