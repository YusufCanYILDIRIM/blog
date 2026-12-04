import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  findPublicProjectBySlug,
  findPublicProjects,
  findPublicProjectsByOwnerSlug,
} from "@/features/projects/repositories/project.repository";
import { seedDevelopmentData } from "@/prisma/seed-data";
import { publicVisibilityWhere } from "@/shared/utils/public-visibility";
import { createTestClient, resetDatabase } from "./test-db";

const db = createTestClient();

beforeEach(async () => {
  await resetDatabase(db);
});

afterAll(async () => {
  await db.$disconnect();
});

async function createOwner() {
  return db.user.create({ data: { email: "sahip@example.test", name: "Örnek Kullanıcı" } });
}

describe("projects", () => {
  it("start as drafts without a publish date", async () => {
    const owner = await createOwner();
    const project = await db.project.create({
      data: { title: "Örnek", slug: "ornek", content: "İçerik", ownerId: owner.id },
    });

    expect(project.status).toBe("DRAFT");
    expect(project.publishedAt).toBeNull();
  });

  it("enforce unique slugs across owners", async () => {
    const owner = await createOwner();
    const other = await db.user.create({
      data: { email: "diger@example.test", name: "Diğer Kullanıcı" },
    });
    await db.project.create({
      data: { title: "İlk", slug: "ayni", content: "İçerik", ownerId: owner.id },
    });

    await expect(
      db.project.create({
        data: { title: "İkinci", slug: "ayni", content: "İçerik", ownerId: other.id },
      }),
    ).rejects.toMatchObject({ code: "P2002" });
  });

  it("prevent deletion of a user who still owns a project", async () => {
    const owner = await createOwner();
    await db.project.create({
      data: { title: "Örnek", slug: "ornek", content: "İçerik", ownerId: owner.id },
    });

    await expect(db.user.delete({ where: { id: owner.id } })).rejects.toMatchObject({
      code: "P2003",
    });
    expect(await db.project.count({ where: { ownerId: owner.id } })).toBe(1);
  });
});

describe("public visibility", () => {
  it("returns only published posts and projects dated at or before now", async () => {
    const owner = await createOwner();
    const now = new Date("2026-01-01T12:00:00Z");
    const past = new Date("2025-01-01T12:00:00Z");
    const future = new Date("2099-01-01T12:00:00Z");
    const records = [
      { slug: "yayinda", status: "PUBLISHED", publishedAt: past },
      { slug: "tam-simdi", status: "PUBLISHED", publishedAt: now },
      { slug: "taslak", status: "DRAFT", publishedAt: past },
      { slug: "arsiv", status: "ARCHIVED", publishedAt: past },
      { slug: "ileri-tarihli", status: "PUBLISHED", publishedAt: future },
      { slug: "tarihsiz", status: "PUBLISHED", publishedAt: null },
    ] as const;
    const contents = records.map((record) => ({ ...record, title: "Örnek", content: "İçerik" }));
    await db.post.createMany({ data: contents.map((item) => ({ ...item, authorId: owner.id })) });
    await db.project.createMany({ data: contents.map((item) => ({ ...item, ownerId: owner.id })) });

    const where = publicVisibilityWhere(now);
    const orderBy = { slug: "asc" } as const;
    const posts = await db.post.findMany({
      where,
      orderBy,
      take: records.length,
      select: { slug: true },
    });
    const [projects, count] = await findPublicProjects(db, now, { skip: 0, take: records.length });

    const visible = [{ slug: "tam-simdi" }, { slug: "yayinda" }];
    expect(posts).toEqual(visible);
    expect(projects.map(({ slug }) => ({ slug }))).toEqual(visible);
    expect(count).toBe(visible.length);
    for (const record of records.slice(2)) {
      expect(await findPublicProjectBySlug(db, now, record.slug)).toBeNull();
    }
  });
});

describe("public project repository", () => {
  const now = new Date("2026-01-01T12:00:00Z");
  const past = new Date("2025-01-01T12:00:00Z");
  const ownerProfile = { slug: "sahip", displayName: "Örnek Kullanıcı" };

  beforeEach(async () => {
    const owner = await createOwner();
    await db.profile.create({ data: { ...ownerProfile, userId: owner.id } });
    const other = await db.user.create({
      data: {
        email: "diger@example.test",
        name: "Diğer Kullanıcı",
        profile: { create: { slug: "diger", displayName: "Diğer Kullanıcı" } },
      },
    });
    const inactive = await db.user.create({
      data: {
        email: "pasif@example.test",
        name: "Pasif Kullanıcı",
        active: false,
        profile: { create: { slug: "pasif", displayName: "Pasif Kullanıcı" } },
      },
    });

    await db.project.createMany({
      data: [
        { slug: "ilk", publishedAt: now, ownerId: owner.id, sortOrder: 0 },
        { slug: "ikinci", publishedAt: past, ownerId: owner.id, sortOrder: 0 },
        { slug: "ucuncu", publishedAt: now, ownerId: other.id, sortOrder: 1 },
        { slug: "gizli", publishedAt: now, ownerId: inactive.id, sortOrder: 0 },
      ].map((project) => ({
        ...project,
        status: "PUBLISHED",
        title: "Örnek",
        content: "İçerik",
      })),
    });
  });

  it("paginates in public order and counts all visible projects", async () => {
    const [first, firstCount] = await findPublicProjects(db, now, { skip: 0, take: 2 });
    const [second, secondCount] = await findPublicProjects(db, now, { skip: 2, take: 1 });
    expect(first.map(({ slug }) => slug)).toEqual(["ilk", "ikinci"]);
    expect(second.map(({ slug }) => slug)).toEqual(["ucuncu"]);
    expect([firstCount, secondCount]).toEqual([3, 3]);
  });

  it("reads detail by slug and hides inactive owners", async () => {
    await expect(findPublicProjectBySlug(db, now, "ilk")).resolves.toMatchObject({
      slug: "ilk",
      content: "İçerik",
      owner: { profile: ownerProfile },
    });
    await expect(findPublicProjectBySlug(db, now, "gizli")).resolves.toBeNull();
    await expect(findPublicProjectBySlug(db, now, "yok")).resolves.toBeNull();
  });

  it("filters by owner profile and applies the limit", async () => {
    const items = await findPublicProjectsByOwnerSlug(db, now, "sahip", 1);
    expect(items.map(({ slug }) => slug)).toEqual(["ilk"]);
    await expect(findPublicProjectsByOwnerSlug(db, now, "pasif", 6)).resolves.toEqual([]);
  });
});

describe("development seed", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("keeps the same record counts when it runs a second time", async () => {
    const countRecords = () =>
      db.$transaction([
        db.user.count(),
        db.profile.count(),
        db.category.count(),
        db.post.count(),
        db.project.count(),
      ]);

    await seedDevelopmentData(db);
    const first = await countRecords();
    expect(first).toEqual([2, 2, 1, 10, 10]);

    await seedDevelopmentData(db);
    expect(await countRecords()).toEqual(first);
  });

  it("refuses to run in production and writes nothing", async () => {
    vi.stubEnv("NODE_ENV", "production");

    await expect(seedDevelopmentData(db)).rejects.toThrow("production");
    expect(await db.user.count()).toBe(0);
  });
});
