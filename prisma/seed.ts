import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/client";
import { seedDevelopmentData } from "./seed-data";

async function main(): Promise<void> {
  try {
    process.loadEnvFile();
  } catch {
    // .env yoksa ortam değişkenleri dışarıdan sağlanır.
  }

  if (process.env["NODE_ENV"] === "production") {
    throw new Error("Geliştirme seed'i production ortamında çalıştırılamaz.");
  }

  const connectionString = process.env["DATABASE_URL"];
  if (!connectionString) {
    throw new Error("Geliştirme seed'i için DATABASE_URL tanımlanmalı.");
  }

  const client = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

  try {
    await seedDevelopmentData(client);
  } finally {
    await client.$disconnect();
  }
}

void main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
