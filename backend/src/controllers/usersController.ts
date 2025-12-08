import { Request, Response } from "express";
import prisma from "../utils/prisma.ts";
import { hashPassword } from "../utils/hash.ts";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: "User with this email already exists" });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        status: "ACTIVE", // Ensure new users are created as ACTIVE
      },
      select: { id: true, name: true, email: true, role: true, status: true },
    });

    console.log(`[Create User] Created user ${email} with status: ACTIVE`);

    return res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    console.error("Create user error:", error);
    return res.status(500).json({ error: "Failed to create user" });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, status: true },
    });

    return res.json(users);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch users" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, email: true, role: true, status: true },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch user" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { name, email, password, role, status } = req.body;

    // Only include fields that are provided
    const data: any = {};
    if (name !== undefined) data.name = name;
    if (email !== undefined) data.email = email;
    if (role !== undefined) data.role = role;
    if (status !== undefined) {
      // Convert lowercase status to uppercase for database
      data.status = status.toUpperCase();
    }

    if (password) {
      data.password = await hashPassword(password);
    }

    console.log(`[Update User] Updating user ${id} with data:`, data);

    const user = await prisma.user.update({
      where: { id },
      data,
      select: { id: true, name: true, email: true, role: true, status: true },
    });

    console.log(`[Update User] User ${id} updated successfully. New status: ${user.status}`);

    return res.json({ message: "User updated", user });
  } catch (error) {
    console.error("Update user error:", error);
    return res.status(500).json({ error: "Failed to update user" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    await prisma.user.delete({ where: { id } });

    return res.json({ message: "User deleted" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete user" });
  }
};
