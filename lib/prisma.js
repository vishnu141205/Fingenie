import { PrismaClient } from "../lib/generated/prisma";

// Prevent multiple instances of Prisma Client in development
// https://pris.ly/d/help/next-js-best-practices

export const db = globalThis.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") {
    globalThis.prisma = db;
}