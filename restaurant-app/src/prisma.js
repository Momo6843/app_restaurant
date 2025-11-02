import pkg from '../generated/prisma/index.js'; // <-- ici on pointe vers le client généré
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

export default prisma;
