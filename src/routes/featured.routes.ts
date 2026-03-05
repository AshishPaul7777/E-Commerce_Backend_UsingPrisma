import { Router } from "express";
import { addFeatured, getFeatured } from "../controllers/featured.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = Router();

router.post("/", authenticate, authorize("SELLER"), addFeatured);

router.get("/", getFeatured);

export default router;