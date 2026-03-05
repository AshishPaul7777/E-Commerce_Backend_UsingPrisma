"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const product_controller_1 = require("../controllers/product.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const role_middleware_1 = require("../middleware/role.middleware");
const validate_middleware_1 = require("../middleware/validate.middleware");
const product_schema_1 = require("../schemas/product.schema");
const router = express_1.default.Router();
router.post("/", auth_middleware_1.authenticate, (0, role_middleware_1.authorize)("SELLER"), (0, validate_middleware_1.validate)(product_schema_1.createProductSchema), product_controller_1.create);
router.get("/", product_controller_1.getAll);
router.get("/:id", product_controller_1.getOne);
router.delete("/:id", auth_middleware_1.authenticate, (0, role_middleware_1.authorize)("SELLER"), product_controller_1.remove);
exports.default = router;
