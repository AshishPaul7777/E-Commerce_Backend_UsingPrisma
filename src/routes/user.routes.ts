import express from "express";
import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

// Protected route to get user profile
router.get("/profile", authenticate, (req, res) => {
  res.json({
    message: "User profile route working",
    user: (req as any).user,
  });
});

export default router;
