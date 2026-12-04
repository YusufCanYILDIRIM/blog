export function toSafeHttpUrl(value: string | null | undefined): string | null {
  const url = URL.parse(value ?? "");
  return url && (url.protocol === "http:" || url.protocol === "https:") ? url.href : null;
}
