import type { Prisma, PrismaClient } from "./generated/client";

const authors = [
  {
    slug: "ayse",
    email: "ayse@example.com",
    name: "Ayşe Örnek",
    headline: "Arayüz geliştiricisi",
    bio: "Küçük arayüz deneyleri ve erişilebilir bileşenler üzerine çalışır.",
    topic: "Erişilebilir arayüzler",
  },
  {
    slug: "mehmet",
    email: "mehmet@example.com",
    name: "Mehmet Örnek",
    headline: "Veri uygulamaları geliştiricisi",
    bio: "Veriyi düzenlemeye ve anlamlandırmaya yönelik küçük araçlar geliştirir.",
    topic: "Veri araçları",
  },
];

const posts = [
  { slug: "ilk-adimlar", title: "İlk adımlar", status: "PUBLISHED", date: "2025-01-15" },
  { slug: "uygulama-notlari", title: "Uygulama notları", status: "PUBLISHED", date: "2025-02-12" },
  { slug: "calisma-taslagi", title: "Çalışma taslağı", status: "DRAFT", date: null },
  { slug: "sonraki-adimlar", title: "Sonraki adımlar", status: "PUBLISHED", date: "2099-01-15" },
  { slug: "eski-notlar", title: "Eski notlar", status: "ARCHIVED", date: "2024-11-20" },
] as const;

const projects = [
  {
    slug: "ornek-atolye",
    title: "Örnek atölye",
    status: "PUBLISHED",
    date: "2025-01-20",
    order: 0,
  },
  {
    slug: "deneme-araci",
    title: "Deneme aracı",
    status: "PUBLISHED",
    date: "2025-02-20",
    order: 1,
  },
  { slug: "yeni-prototip", title: "Yeni prototip", status: "DRAFT", date: null, order: 2 },
  {
    slug: "gelecek-surum",
    title: "Gelecek sürüm",
    status: "PUBLISHED",
    date: "2099-02-01",
    order: 3,
  },
  { slug: "eski-calisma", title: "Eski çalışma", status: "ARCHIVED", date: "2024-10-05", order: 4 },
] as const;

type Author = (typeof authors)[number];
type Tx = Prisma.TransactionClient;

/**
 * Örnek verileri tek işlemde ekler; daha önce eklenen kayıtlar `upsert` ile korunur.
 * Seed yalnız geliştirme içindir: production'da giriş noktası atlansa bile burada durur.
 */
export async function seedDevelopmentData(client: PrismaClient): Promise<void> {
  if (process.env["NODE_ENV"] === "production") {
    throw new Error("Geliştirme seed'i production ortamında çalıştırılamaz.");
  }

  await client.$transaction(async (tx) => {
    const category = await tx.category.upsert({
      where: { slug: "gelistirme-notlari" },
      create: { slug: "gelistirme-notlari", name: "Geliştirme notları" },
      update: {},
      select: { id: true },
    });

    for (const author of authors) {
      await seedAuthor(tx, author, category.id);
    }
  });
}

async function seedAuthor(tx: Tx, author: Author, categoryId: string): Promise<void> {
  const user = await tx.user.upsert({
    where: { email: author.email },
    create: { email: author.email, name: author.name },
    update: {},
    select: { id: true },
  });

  await tx.profile.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      slug: author.slug,
      displayName: author.name,
      headline: author.headline,
      bio: author.bio,
      websiteUrl: `https://example.com/${author.slug}`,
    },
    update: {},
    select: { id: true },
  });

  await seedPosts(tx, author, user.id, categoryId);
  await seedProjects(tx, author, user.id);
}

function toDate(date: string | null): Date | null {
  return date === null ? null : new Date(date);
}

async function seedPosts(
  tx: Tx,
  author: Author,
  userId: string,
  categoryId: string,
): Promise<void> {
  for (const post of posts) {
    const slug = `${author.slug}-${post.slug}`;
    const title = `${author.topic}: ${post.title}`;
    await tx.post.upsert({
      where: { slug },
      create: {
        slug,
        title,
        content: `## Adımlar\n\n- Örneği hazırla.\n- Sonucu gözden geçir.\n\n\`\`\`ts\nconst tamamlandi = true;\n\`\`\``,
        status: post.status,
        publishedAt: toDate(post.date),
        authorId: userId,
        categoryId,
      },
      update: {},
      select: { id: true },
    });
  }
}

async function seedProjects(tx: Tx, author: Author, userId: string): Promise<void> {
  for (const project of projects) {
    const slug = `${author.slug}-${project.slug}`;
    const title = `${author.topic}: ${project.title}`;
    await tx.project.upsert({
      where: { slug },
      create: {
        slug,
        title,
        summary: `${author.topic} üzerine örnek bir portfolyo çalışması.`,
        content: `Temel fikri küçük bir örnekle gösteren bir çalışma.\n\n## Neler var\n\n- Küçük, çalışır bir örnek\n- Kısa bir değerlendirme`,
        repoUrl: `https://example.com/depolar/${slug}`,
        liveUrl: `https://example.com/projeler/${slug}`,
        status: project.status,
        publishedAt: toDate(project.date),
        sortOrder: project.order,
        ownerId: userId,
      },
      update: {},
      select: { id: true },
    });
  }
}
