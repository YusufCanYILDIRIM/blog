/** Tüm public sorgularda yazı ve projelere aynı yayın kuralını uygular. */
export function publicVisibilityWhere(now: Date) {
  return { status: "PUBLISHED", publishedAt: { lte: now } } as const;
}
