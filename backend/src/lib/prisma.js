// One shared Prisma client for the whole backend.
// (Avoid creating a new client in every file.)
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

module.exports = prisma;
