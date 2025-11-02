import prisma from "../prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

// Inscription
export const register = async (req, res) => {
  const { name, email, password, role } = req.body;

  // Validation des entrées
  if (!name || name.length < 2) {
    return res.status(400).json({ msg: "Le nom doit contenir au moins 2 caractères" });
  }
  if (!email || !email.includes("@")) {
    return res.status(400).json({ msg: "Email invalide" });
  }
  if (!password || password.length < 6) {
    return res.status(400).json({ msg: "Le mot de passe doit contenir au moins 6 caractères" });
  }
  if (role && role !== "employe" && role !== "admin") {
    return res.status(400).json({ msg: "Rôle invalide" });
  }

  // Vérifier si l'utilisateur actuel est admin pour créer un admin
  if (role === "admin" && (!req.user || req.user.role !== "admin")) {
    return res.status(403).json({ msg: "Seul un admin peut créer un admin" });
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) return res.status(400).json({ msg: "Email déjà utilisé" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, role: role || "employe" },
  });

  res.json({ msg: "Utilisateur créé", user: { id: user.id, name: user.name, email: user.email, role: user.role } });
};

// Connexion
export const login = async (req, res) => {
  const { email, password } = req.body;

  // Validation des entrées
  if (!email || !email.includes("@")) {
    return res.status(400).json({ msg: "Email invalide" });
  }
  if (!password) {
    return res.status(400).json({ msg: "Mot de passe requis" });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ msg: "Utilisateur non trouvé" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Mot de passe incorrect" });

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
  res.json({ token, user: { id: user.id, role: user.role } });
};