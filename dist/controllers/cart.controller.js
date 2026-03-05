"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.view = exports.add = void 0;
const cart_service_1 = require("../services/cart.service");
const cart_schema_1 = require("../schemas/cart.schema");
const add = async (req, res) => {
    try {
        const userId = req.user.id;
        const body = cart_schema_1.addToCartSchema.parse(req.body);
        const item = await (0, cart_service_1.addToCart)(userId, body.productId, body.quantity);
        res.status(201).json(item);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message
            });
        }
        res.status(500).json({
            message: "Something went wrong"
        });
    }
};
exports.add = add;
const view = async (req, res) => {
    try {
        const userId = req.user.id;
        const cart = await (0, cart_service_1.getCart)(userId);
        res.json(cart);
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to fetch cart"
        });
    }
};
exports.view = view;
const remove = async (req, res) => {
    try {
        const { id } = req.params;
        await (0, cart_service_1.removeCartItem)(id);
        res.json({
            message: "Item removed"
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to remove item"
        });
    }
};
exports.remove = remove;
