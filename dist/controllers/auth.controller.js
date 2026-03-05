"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.refresh = exports.login = exports.register = void 0;
const auth_service_1 = require("../services/auth.service");
const token_1 = require("../lib/token");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_1 = require("../lib/prisma");
// register
const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const user = await (0, auth_service_1.registerUser)(name, email, password, role);
        res.status(201).json({
            message: "User created",
            user,
        });
    }
    catch (error) {
        res.status(400).json({
            error: error.message,
        });
    }
};
exports.register = register;
// Login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const { user, accessToken, refreshToken } = await (0, auth_service_1.loginUser)(email, password);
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
    }
    catch (error) {
        res.status(400).json({
            error: error.message,
        });
    }
};
exports.login = login;
// /Refresh Endpoint
const refresh = async (req, res) => {
    const token = req.cookies.refreshToken;
    if (!token) {
        return res.status(401).json({ message: "No refresh token" });
    }
    const storedToken = await prisma_1.prisma.refreshToken.findUnique({
        where: { token },
    });
    if (!storedToken) {
        return res.status(403).json({ message: "Invalid refresh token" });
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_REFRESH_SECRET);
        const user = await prisma_1.prisma.user.findUnique({
            where: { id: decoded.id },
        });
        const newAccessToken = (0, token_1.generateAccessToken)(user.id, user.role);
        res.json({ accessToken: newAccessToken });
    }
    catch {
        res.status(403).json({ message: "Token expired" });
    }
};
exports.refresh = refresh;
//logout
const logout = async (req, res) => {
    const token = req.cookies.refreshToken;
    if (token) {
        await prisma_1.prisma.refreshToken.deleteMany({
            where: { token },
        });
    }
    res.clearCookie("refreshToken");
    res.json({
        message: "Logged out successfully",
    });
};
exports.logout = logout;
