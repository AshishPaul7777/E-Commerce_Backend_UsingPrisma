"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
// Protected route to get user profile
router.get("/profile", auth_middleware_1.authenticate, (req, res) => {
    res.json({
        message: "User profile route working",
        user: req.user,
    });
});
exports.default = router;
