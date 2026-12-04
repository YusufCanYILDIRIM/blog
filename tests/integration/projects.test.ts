import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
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
    const posts = await db.post.findMany({ where, orderBy, select: { slug: true } });
    const projects = await db.project.findMany({ where, orderBy, select: { slug: true } });

    const visible = [{ slug: "tam-simdi" }, { slug: "yayinda" }];
    expect(posts).toEqual(visible);
    expect(projects).toEqual(visible);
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
