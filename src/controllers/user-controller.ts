import { prisma } from "../lib/prisma";
import { Request, Response } from "express";

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany();
        res.status(200).json({ message: users, success: true });
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve users", success: false });
    }
}

export const createUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;
    if (!email) {
        return res.status(400).json({ message: "Email is required", success: false });
    }
    try {
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists", success: false });
        }
        const newUser = await prisma.user.create({
            data: { name, email }
        });
        res.status(201).json({ message: newUser, success: true });
    } catch (error) {
        res.status(500).json({ message: "Failed to create user", success: false });
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const user = await prisma.user.findUnique({
            where: { id: Number(id) }
        });
        if (!user) {
            return res.status(404).json({ message: "User not found", success: false });
        }
        const deletedUser = await prisma.user.delete({
            where: { id: Number(id) }
        });
        res.status(200).json({ message: deletedUser, success: true });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete user", success: false });
    }
}