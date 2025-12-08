import { Request, Response } from "express";
import prisma from "../utils/prisma.ts";
import { comparePassword } from "../utils/hash.ts";
import { generateToken } from "../utils/jwt.ts";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body;

    // Validate inputs
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    
    if (!role) {
      return res.status(400).json({ message: "Role is required" });
    }
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    
    console.log(`[Login] User ${email} status: ${user.status}`);
    
    // Check if user account is active
    if (user.status !== "ACTIVE") {
      return res.status(403).json({ message: "Your account has been deactivated. Please contact an administrator." });
    }
    
    // Verify password
    const match = await comparePassword(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    // Verify role matches (case-insensitive)
    const normalizedRole = role.toUpperCase();
    if (user.role !== normalizedRole) {
      return res.status(403).json({ message: `Invalid role. Your account has role: ${user.role}` });
    }

    const token = generateToken({ id: user.id, role: user.role, email: user.email });

    return res.json({ 
      message: "Login successful", 
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Server error", details: err });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    // In a JWT-based system, logout is handled client-side by removing the token
    // This endpoint is mainly for session cleanup if needed
    return res.json({ message: "Logged out successfully" });
  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const me = async (req: Request, res: Response) => {
  try {
    // added by authMiddleware
    // @ts-ignore
    const user = req.user;

    return res.json({ user });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
};
