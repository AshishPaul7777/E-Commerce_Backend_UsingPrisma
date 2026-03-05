"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const order_controller_1 = require("../controllers/order.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const role_middleware_1 = require("../middleware/role.middleware");
const validate_middleware_1 = require("../middleware/validate.middleware");
const order_schema_1 = require("../schemas/order.schema");
const router = express_1.default.Router();
router.post("/", auth_middleware_1.authenticate, (0, role_middleware_1.authorize)("BUYER"), (0, validate_middleware_1.validate)(order_schema_1.createOrderSchema), order_controller_1.placeOrder);
router.get("/", auth_middleware_1.authenticate, (0, role_middleware_1.authorize)("BUYER"), order_controller_1.getUserOrders);
exports.default = router;
