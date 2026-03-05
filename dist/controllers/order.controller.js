"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserOrders = exports.placeOrder = void 0;
const order_service_1 = require("../services/order.service");
const placeOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        const { paymentMethod, shippingAddress } = req.body;
        const order = await (0, order_service_1.createOrder)(userId, paymentMethod, shippingAddress);
        res.status(201).json(order);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message
            });
        }
        res.status(500).json({
            message: "Failed to create order"
        });
    }
};
exports.placeOrder = placeOrder;
const getUserOrders = async (req, res) => {
    try {
        const userId = req.user.id;
        const orders = await (0, order_service_1.getOrders)(userId);
        res.json(orders);
    }
    catch {
        res.status(500).json({
            message: "Failed to fetch orders"
        });
    }
};
exports.getUserOrders = getUserOrders;
