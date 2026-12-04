import { expect, it } from "vitest";
import { publicVisibilityWhere } from "./public-visibility";

it("includes only published content dated at or before the given time", () => {
  const now = new Date("2026-01-01T12:00:00Z");

  expect(publicVisibilityWhere(now)).toEqual({ status: "PUBLISHED", publishedAt: { lte: now } });
});
