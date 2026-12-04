import { describe, expect, it } from "vitest";
import { readingMinutes } from "./reading-time";

describe("readingMinutes", () => {
  const text = "yazı ".repeat(200).trim();

  it("returns at least one minute", () => {
    expect(readingMinutes("")).toBe(1);
    expect(readingMinutes("Kısa bir yazı.")).toBe(1);
  });

  it("rounds up after each 200 words", () => {
    expect(readingMinutes(text)).toBe(1);
    expect(readingMinutes(`${text} son`)).toBe(2);
  });

  it("ignores Markdown markers, code and link destinations", () => {
    expect(
      readingMinutes(
        `## [**${text}**](https://example.test/okuma)\n\n---\n\n\`satır içi\`\n\n\`\`\`ts\nörnek kod\n\`\`\`\n\n~~~\nörnek kod\n~~~\n\n    girintili kod`,
      ),
    ).toBe(1);
  });
});
