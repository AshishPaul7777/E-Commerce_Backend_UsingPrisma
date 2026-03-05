import express from "express";
import {
  create,
  getAll,
  getOne,
  remove,
} from "../controllers/product.controller";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { validate } from "../middleware/validate.middleware";
import { createProductSchema } from "../schemas/product.schema";

const router = express.Router();

router.post(
  "/",
  authenticate,
  authorize("SELLER"),
  validate(createProductSchema),
  create
);
router.get("/", getAll);

router.get("/:id", getOne);

router.delete("/:id", authenticate, authorize("SELLER"), remove);

export default router;
