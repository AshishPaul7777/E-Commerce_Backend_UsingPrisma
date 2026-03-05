import express from "express";
import { placeOrder, getUserOrders } from "../controllers/order.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { validate } from "../middleware/validate.middleware";
import { createOrderSchema } from "../schemas/order.schema";

const router = express.Router();

router.post(
  "/",
  authenticate,
  authorize("BUYER"),
  validate(createOrderSchema),
  placeOrder
);

router.get(
  "/",
  authenticate,
  authorize("BUYER"),
  getUserOrders
);

export default router;