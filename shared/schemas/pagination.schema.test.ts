import { describe, expect, it } from "vitest";
import { pageParamSchema, toSkipTake, totalPages } from "./pagination.schema";

describe("sayfalama", () => {
  it.each([undefined, "", "0", "-1", "1.5", "geçersiz", []])(
    "%j için ilk sayfayı kullanır",
    (value) => {
      expect(pageParamSchema.parse(value)).toBe(1);
    },
  );

  it("tekrarlanan parametrenin ilk değerini kullanır", () => {
    expect(pageParamSchema.parse(["3", "5"])).toBe(3);
    expect(pageParamSchema.parse(["geçersiz", "5"])).toBe(1);
  });

  it("ofseti ve toplam sayfa sayısını hesaplar", () => {
    expect(toSkipTake(1)).toEqual({ skip: 0, take: 12 });
    expect(toSkipTake(3)).toEqual({ skip: 24, take: 12 });
    expect([0, 12, 13].map(totalPages)).toEqual([0, 1, 2]);
  });
});
