// Seed script: adds a test user so you can log in during development.
// Run with: npx prisma db seed

const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  const email = "test@example.com";
  const plainPassword = "password123";

  // Hash the password before saving (never store plain text)
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  // upsert = create if missing, update if already exists
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      password: hashedPassword,
    },
  });

  console.log("Seed complete. Test user ready:");
  console.log({ id: user.id, email: user.email });
  console.log("Login with: test@example.com / password123");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
