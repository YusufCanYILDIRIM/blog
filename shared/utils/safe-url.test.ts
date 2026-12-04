import { describe, expect, it } from "vitest";
import { toSafeHttpUrl } from "./safe-url";

describe("toSafeHttpUrl", () => {
  it.each(["http", "https"])("%s adresini normalleştirir", (protocol) => {
    expect(toSafeHttpUrl(`${protocol}://example.com`)).toBe(`${protocol}://example.com/`);
  });

  it.each([
    null,
    undefined,
    "",
    "/yerel",
    "//example.com",
    "mailto:a@example.com",
    "javascript:void(0)",
    "https://",
  ])("%j adresini reddeder", (value) => expect(toSafeHttpUrl(value)).toBeNull());
});
