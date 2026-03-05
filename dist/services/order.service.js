"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrders = exports.createOrder = void 0;
const prisma_1 = require("../lib/prisma");
const createOrder = async (userId, paymentMethod, shippingAddress) => {
    const cart = await prisma_1.prisma.cart.findFirst({
        where: { userId },
        include: {
            items: true
        }
    });
    if (!cart || cart.items.length === 0) {
        throw new Error("Cart is empty");
    }
    const order = await prisma_1.prisma.order.create({
        data: {
            userId,
            paymentMethod,
            shippingAddress,
            expectedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
        }
    });
    const orderItems = cart.items.map(item => ({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        totalPrice: item.totalPrice
    }));
    await prisma_1.prisma.orderItem.createMany({
        data: orderItems
    });
    await prisma_1.prisma.cartItem.deleteMany({
        where: { cartId: cart.id }
    });
    return order;
};
exports.createOrder = createOrder;
const getOrders = async (userId) => {
    return prisma_1.prisma.order.findMany({
        where: { userId },
        include: {
            items: {
                include: {
                    product: true
                }
            }
        }
    });
};
exports.getOrders = getOrders;
