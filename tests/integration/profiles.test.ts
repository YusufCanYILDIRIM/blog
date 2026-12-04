import { afterAll, beforeEach, describe, expect, it } from "vitest";
import {
  findPublicProfileBySlug,
  findPublicProfiles,
} from "@/features/profiles/repositories/profile.repository";
import { createTestClient, resetDatabase } from "./test-db";

const db = createTestClient();

beforeEach(async () => {
  await resetDatabase(db);
});

afterAll(async () => {
  await db.$disconnect();
});

function createProfile(slug: string, displayName: string, sortOrder: number, active = true) {
  return db.user.create({
    data: {
      email: `${slug}@example.test`,
      name: displayName,
      active,
      profile: { create: { slug, displayName, sortOrder } },
    },
  });
}

describe("public profiles", () => {
  it("orders active profiles by sort order and then display name", async () => {
    await createProfile("zeynep", "Zeynep", 1);
    await createProfile("ayse", "Ayşe", 2);
    await createProfile("mehmet", "Mehmet", 1);

    const profiles = await findPublicProfiles(db, 10);

    expect(profiles.map(({ slug }) => slug)).toEqual(["mehmet", "zeynep", "ayse"]);
  });

  it("excludes inactive profiles from both queries", async () => {
    await createProfile("pasif", "Pasif", 0, false);
    await createProfile("etkin", "Etkin", 1);

    const profiles = await findPublicProfiles(db, 10);

    expect(profiles.map(({ slug }) => slug)).toEqual(["etkin"]);
    await expect(findPublicProfileBySlug(db, "pasif")).resolves.toBeNull();
  });

  it("returns only public fields from both queries", async () => {
    await createProfile("ayse", "Ayşe", 1);
    const publicProfile = {
      slug: "ayse",
      displayName: "Ayşe",
      headline: null,
      bio: null,
      avatarUrl: null,
      location: null,
      websiteUrl: null,
      githubUrl: null,
      linkedinUrl: null,
    };

    await expect(findPublicProfiles(db, 10)).resolves.toStrictEqual([publicProfile]);
    await expect(findPublicProfileBySlug(db, "ayse")).resolves.toStrictEqual(publicProfile);
  });

  it("limits results to the requested number of profiles", async () => {
    await createProfile("mehmet", "Mehmet", 2);
    await createProfile("ayse", "Ayşe", 1);

    const profiles = await findPublicProfiles(db, 1);

    expect(profiles.map(({ slug }) => slug)).toEqual(["ayse"]);
  });

  it("returns null for an unknown slug", async () => {
    await expect(findPublicProfileBySlug(db, "bilinmeyen")).resolves.toBeNull();
  });
});
