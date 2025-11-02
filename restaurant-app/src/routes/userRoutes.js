import express from "express";
import { getUsers, deleteUser, updateUser } from "../controllers/userController.js";
import { auth, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", auth, adminOnly, getUsers);
router.delete("/:id", auth, adminOnly, deleteUser);
router.put("/:id", auth, adminOnly, updateUser);

export default router;