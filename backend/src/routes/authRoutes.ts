import { Router } from "express";
import { login, logout, me } from "../controllers/authController.ts";
import { authMiddleware } from "../middlewares/authMiddleware.ts";

const router = Router();

// Public routes
router.post("/login", login);
router.post("/logout", logout);

// Protected route
router.get("/me", authMiddleware, me);

export default router;
