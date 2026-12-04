import Markdown, { type Components, type UrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import { siteConfig } from "@/config/site";
import { toSafeHttpUrl } from "@/shared/utils/safe-url";

interface MarkdownContentProps {
  readonly content: string;
}

const transformUrl: UrlTransform = (value, key) => {
  const url = value.trim();
  if (url.startsWith("#") || /^\/(?![/\\])/.test(url.replace(/[\t\r\n]/g, ""))) return url;
  if (key === "href" && /^mailto:/i.test(url)) return url;
  return toSafeHttpUrl(url) ?? undefined;
};

const siteOrigin = URL.parse(siteConfig.url)?.origin;

/** Yalnız başka bir siteye giden http(s) bağlantıları yeni sekmede açılır. */
function isExternalHttpUrl(href: string) {
  const safe = toSafeHttpUrl(href);
  return safe !== null && new URL(safe).origin !== siteOrigin;
}

const components: Components = {
  a: ({ href, children }) => {
    if (!href) return <a>{children}</a>;

    const external = isExternalHttpUrl(href);
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="text-primary underline underline-offset-4"
      >
        {children}
      </a>
    );
  },
  img: ({ src, alt, title }) => {
    if (!src) return alt;
    return (
      // eslint-disable-next-line @next/next/no-img-element -- Markdown görsellerinin adresleri içerikten gelir.
      <img
        src={src}
        alt={alt ?? ""}
        title={title}
        loading="lazy"
        className="h-auto max-w-full rounded-lg"
      />
    );
  },
  h1: ({ children }) => <h2>{children}</h2>,
  table: ({ children }) => (
    <div className="overflow-x-auto rounded-lg border">
      <table className="[&_th]:bg-muted w-full border-collapse text-sm [&_td]:border-t [&_td]:p-3 [&_th]:p-3">
        {children}
      </table>
    </div>
  ),
};

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="text-foreground [&_blockquote]:text-muted-foreground [&_pre]:bg-muted [&_code]:bg-muted space-y-4 leading-relaxed wrap-break-word [&_:is(h2,h3,h4,h5,h6)]:font-semibold [&_blockquote]:border-s-2 [&_blockquote]:ps-4 [&_h2]:text-2xl [&_h3]:text-xl [&_ol]:list-decimal [&_ol]:ps-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:p-4 [&_ul]:list-disc [&_ul]:ps-6">
      <Markdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        urlTransform={transformUrl}
        components={components}
      >
        {content}
      </Markdown>
    </div>
  );
}
