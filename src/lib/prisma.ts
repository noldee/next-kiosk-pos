import { PrismaClient } from "@/src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const connectionString = new URL(process.env.DATABASE_URL!);
  const sslMode = connectionString.searchParams.get("sslmode")?.toLowerCase();
  if (sslMode && ["prefer", "require", "verify-ca"].includes(sslMode)) {
    connectionString.searchParams.set("sslmode", "verify-full");
  }

  const adapter = new PrismaPg({
    connectionString: connectionString.toString(),
  });

  return new PrismaClient({ adapter });
}

export const prisma =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}