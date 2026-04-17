import { PrismaClient } from "@prisma/client";

/**
 * Una sola instancia de Prisma en desarrollo evita demasiadas conexiones
 * cuando Next recarga módulos en caliente.
 */
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
