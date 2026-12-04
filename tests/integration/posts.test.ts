import { afterAll, beforeEach, describe, expect, it } from "vitest";
import {
  findPublicPostBySlug,
  findPublicPosts,
  findPublicPostsByAuthorSlug,
} from "@/features/posts/repositories/post.repository";
import { createTestClient, resetDatabase } from "./test-db";

const db = createTestClient();
const now = new Date("2026-01-01T12:00:00Z");
const past = new Date("2025-01-01T12:00:00Z");
const future = new Date("2027-01-01T12:00:00Z");
const authorProfile = { slug: "yazar", displayName: "Örnek Yazar" };

function createAuthor(slug: string, displayName: string, active = true) {
  return db.user.create({
    data: {
      email: `${slug}@example.test`,
      name: displayName,
      active,
      profile: { create: { slug, displayName } },
    },
  });
}

beforeEach(async () => {
  await resetDatabase(db);
  const author = await createAuthor(authorProfile.slug, authorProfile.displayName);
  const other = await createAuthor("diger", "Diğer Yazar");
  const inactive = await createAuthor("pasif", "Pasif Yazar", false);

  await db.post.createMany({
    data: [
      {
        id: "00000000-0000-4000-8000-000000000002",
        slug: "diger-yazi",
        publishedAt: now,
        authorId: other.id,
      },
      { slug: "eski", publishedAt: past, authorId: author.id },
      {
        id: "00000000-0000-4000-8000-000000000001",
        slug: "yeni",
        publishedAt: now,
        authorId: author.id,
      },
      { slug: "pasif-yazi", publishedAt: now, authorId: inactive.id },
      { slug: "gelecek", publishedAt: future, authorId: author.id },
      { slug: "tarihsiz", publishedAt: null, authorId: author.id },
      { slug: "taslak", status: "DRAFT" as const, publishedAt: past, authorId: author.id },
      { slug: "arsiv", status: "ARCHIVED" as const, publishedAt: past, authorId: author.id },
    ].map(
      (post) => ({ title: "Örnek", content: "## İçerik", status: "PUBLISHED", ...post }) as const,
    ),
  });
});

afterAll(async () => {
  await db.$disconnect();
});

describe("public post repository", () => {
  it("filters unpublished posts and inactive authors, orders and paginates with a full count", async () => {
    const [first, firstCount] = await findPublicPosts(db, now, { skip: 0, take: 2 });
    const [second, secondCount] = await findPublicPosts(db, now, { skip: 2, take: 2 });
    expect(first.map(({ slug }) => slug)).toEqual(["yeni", "diger-yazi"]);
    expect(second.map(({ slug }) => slug)).toEqual(["eski"]);
    expect([firstCount, secondCount]).toEqual([3, 3]);
  });

  it("reads Markdown content and ordered tags by slug", async () => {
    const category = { name: "Notlar", slug: "notlar" };
    const firstTag = { name: "Arayüz", slug: "arayuz" };
    const secondTag = { name: "Veri", slug: "veri" };
    await db.post.update({
      where: { slug: "yeni" },
      data: {
        category: { create: category },
        tags: { create: [{ tag: { create: secondTag } }, { tag: { create: firstTag } }] },
      },
    });

    await expect(findPublicPostBySlug(db, now, "yeni")).resolves.toMatchObject({
      slug: "yeni",
      content: "## İçerik",
      author: { profile: authorProfile },
      category,
      tags: [{ tag: firstTag }, { tag: secondTag }],
    });
  });

  it.each(["pasif-yazi", "taslak", "arsiv", "gelecek", "tarihsiz", "yok"])(
    "hides unavailable detail %s",
    async (slug) => {
      await expect(findPublicPostBySlug(db, now, slug)).resolves.toBeNull();
    },
  );

  it("limits visible posts to the requested author profile", async () => {
    const limited = await findPublicPostsByAuthorSlug(db, now, "yazar", 1);
    const visible = await findPublicPostsByAuthorSlug(db, now, "yazar", 5);
    expect(limited.map(({ slug }) => slug)).toEqual(["yeni"]);
    expect(visible.map(({ slug }) => slug)).toEqual(["yeni", "eski"]);
    await expect(findPublicPostsByAuthorSlug(db, now, "pasif", 5)).resolves.toEqual([]);
  });
});
