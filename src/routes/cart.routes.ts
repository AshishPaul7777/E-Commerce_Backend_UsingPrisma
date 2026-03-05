import express from "express";
import { add, view, remove } from "../controllers/cart.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = express.Router();

router.post("/add", authenticate, authorize("BUYER"), add);

router.get("/", authenticate, authorize("BUYER"), view);

router.delete("/item/:id", authenticate, authorize("BUYER"), remove);

export default router;
