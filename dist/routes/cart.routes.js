"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cart_controller_1 = require("../controllers/cart.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const role_middleware_1 = require("../middleware/role.middleware");
const router = express_1.default.Router();
router.post("/add", auth_middleware_1.authenticate, (0, role_middleware_1.authorize)("BUYER"), cart_controller_1.add);
router.get("/", auth_middleware_1.authenticate, (0, role_middleware_1.authorize)("BUYER"), cart_controller_1.view);
router.delete("/item/:id", auth_middleware_1.authenticate, (0, role_middleware_1.authorize)("BUYER"), cart_controller_1.remove);
exports.default = router;
