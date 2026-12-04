import { describe, expect, it } from "vitest";
import { profileSlugSchema } from "./profile-slug.schema";

describe("profileSlugSchema", () => {
  it.each(["a", "0", "ayse-2", "a".repeat(100)])("%j değerini kabul eder", (slug) => {
    expect(profileSlugSchema.parse(slug)).toBe(slug);
  });

  it.each(["", "a".repeat(101), "Ayse", "ayşe", "ayse_2", "ayse 2", "ayse/2", "ayse\n"])(
    "%j değerini reddeder",
    (slug) => {
      expect(profileSlugSchema.safeParse(slug).success).toBe(false);
    },
  );
});
