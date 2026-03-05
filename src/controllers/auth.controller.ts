import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service";
import { generateAccessToken } from "../lib/token";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";

// register
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    const user = await registerUser(name, email, password, role);

    res.status(201).json({
      message: "User created",
      user,
    });
  } catch (error: any) {
    res.status(400).json({
      error: error.message,
    });
  }
};

// Login
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const { user, accessToken, refreshToken } = await loginUser(
      email,
      password,
    );
    const { password: _, ...safeUser } = user;

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      accessToken,
      user: safeUser,
    });
  } catch (error: any) {
    res.status(400).json({
      error: error.message,
    });
  }
};
// /Refresh Endpoint
export const refresh = async (req: Request, res: Response) => {
  const token = req.cookies.refreshToken;

  if (!token) {
    return res.status(401).json({ message: "No refresh token" });
  }

  const storedToken = await prisma.refreshToken.findUnique({
    where: { token },
  });

  if (!storedToken) {
    return res.status(403).json({ message: "Invalid refresh token" });
  }

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_REFRESH_SECRET!);

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    const newAccessToken = generateAccessToken(user!.id, user!.role);

    res.json({ accessToken: newAccessToken });
  } catch {
    res.status(403).json({ message: "Token expired" });
  }
};
//logout
export const logout = async (req: Request, res: Response) => {
  const token = req.cookies.refreshToken;

  if (token) {
    await prisma.refreshToken.deleteMany({
      where: { token },
    });
  }

  res.clearCookie("refreshToken");

  res.json({
    message: "Logged out successfully",
  });
};
