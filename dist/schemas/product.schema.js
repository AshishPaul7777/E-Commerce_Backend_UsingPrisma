"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProductSchema = void 0;
const zod_1 = require("zod");
exports.createProductSchema = zod_1.z.object({
    title: zod_1.z.string().min(3, "Title must be at least 3 characters"),
    description: zod_1.z.string().min(5),
    price: zod_1.z.number().positive(),
    stock: zod_1.z.number().int().min(0),
    productImg: zod_1.z.string().min(1)
});
