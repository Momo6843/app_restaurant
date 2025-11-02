import prisma from "../prisma.js";
import bcrypt from "bcryptjs";

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true },
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Erreur lors de la récupération des utilisateurs" });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const existing = await prisma.user.findUnique({ where: { id: parseInt(id) } });
    if (!existing) return res.status(404).json({ msg: "Utilisateur introuvable" });

    if (existing.id === req.user.id) {
      return res.status(400).json({ msg: "Vous ne pouvez pas vous supprimer vous-même" });
    }

    await prisma.user.delete({ where: { id: parseInt(id) } });
    res.json({ msg: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ msg: "Erreur lors de la suppression de l'utilisateur" });
  }
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;
  try {
    const existing = await prisma.user.findUnique({ where: { id: parseInt(id) } });
    if (!existing) return res.status(404).json({ msg: "Utilisateur introuvable" });

    const data = { name, email, role: role || existing.role };
    if (password) {
      data.password = await bcrypt.hash(password, 10);
    }

    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data,
      select: { id: true, name: true, email: true, role: true },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: "Erreur lors de la modification de l'utilisateur" });
  }
};