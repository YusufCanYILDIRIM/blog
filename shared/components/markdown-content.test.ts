import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { MarkdownContent } from "./markdown-content";

function render(content: string) {
  return renderToStaticMarkup(createElement(MarkdownContent, { content }));
}

describe("MarkdownContent", () => {
  it.each(["javascript:alert(1)", "data:text/plain,metin", "//example.com"])(
    "%s bağlantısına href eklemez",
    (url) => expect(render(`[x](${url})`)).toContain("<a>x</a>"),
  );

  it("sitenin kendi tam adresini yeni sekmede açmaz", () => {
    const own = new URL("/blog/ornek", siteConfig.url).href;
    const markup = render(`[iç](${own})`);
    expect(markup).toContain(`href="${own}"`);
    expect(markup).not.toContain("target=");
  });

  it("ters eğik çizgili adresi site içi göreli yol olarak bırakır", () => {
    // Markdown ayrıştırıcısı `\` karakterini `%5C` olarak kodlar; tarayıcı bunu başka bir alan adına çözmez.
    expect(render("[x](/\\example.com)")).toContain('href="/%5Cexample.com"');
  });

  it("ham HTML'yi atlar ve ana başlığı h2 olarak gösterir", () => {
    const markup = render("# Başlık\n\n<script>alert(1)</script>");
    expect(markup).toContain("<h2>Başlık</h2>");
    expect(markup).not.toMatch(/script|alert\(1\)|<h1/);
  });

  it("GFM tablosu oluşturur", () => {
    const markup = render("| Ad |\n| --- |\n| Örnek |");
    expect(markup).toContain("<table");
    expect(markup).toContain("<td>Örnek</td>");
  });

  it("izinli bağlantıları gösterir ve dış web bağlantısını yeni sekmede açar", () => {
    const markup = render(
      "[web](https://example.com) [yerel](/ornek) [bölüm](#ornek) [posta](mailto:a@example.com)",
    );
    expect(markup).toContain(
      'href="https://example.com/" target="_blank" rel="noopener noreferrer"',
    );
    expect(markup).toContain('href="/ornek"');
    expect(markup).toContain('href="#ornek"');
    expect(markup).toContain('href="mailto:a@example.com"');
  });
});
