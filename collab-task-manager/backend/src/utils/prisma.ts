import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Handle connection errors
prisma.$connect()
  .catch((error: Error) => {
    console.error("Failed to connect to database:", error);
    process.exit(1);
  });

// Handle graceful shutdown
process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await prisma.$disconnect();
  process.exit(0);
});

export default prisma;
