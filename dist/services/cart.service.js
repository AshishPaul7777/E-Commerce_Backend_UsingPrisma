"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeCartItem = exports.getCart = exports.addToCart = void 0;
const prisma_1 = require("../lib/prisma");
const addToCart = async (userId, productId, quantity) => {
    // find product
    const product = await prisma_1.prisma.product.findUnique({
        where: { id: productId },
    });
    if (!product) {
        throw new Error("Product not found");
    }
    // find or create cart
    let cart = await prisma_1.prisma.cart.findFirst({
        where: { userId },
    });
    if (!cart) {
        cart = await prisma_1.prisma.cart.create({
            data: { userId },
        });
    }
    // check if item already exists
    const existingItem = await prisma_1.prisma.cartItem.findFirst({
        where: {
            cartId: cart.id,
            productId,
        },
    });
    if (existingItem) {
        return prisma_1.prisma.cartItem.update({
            where: { id: existingItem.id },
            data: {
                quantity: existingItem.quantity + quantity,
                totalPrice: (existingItem.quantity + quantity) * product.price,
            },
        });
    }
    return prisma_1.prisma.cartItem.create({
        data: {
            cartId: cart.id,
            productId,
            quantity,
            totalPrice: quantity * product.price,
        },
    });
};
exports.addToCart = addToCart;
const getCart = async (userId) => {
    const cart = await prisma_1.prisma.cart.findFirst({
        where: { userId },
        include: {
            items: {
                include: {
                    product: true,
                },
            },
        },
    });
    return cart;
};
exports.getCart = getCart;
const removeCartItem = async (itemId) => {
    return prisma_1.prisma.cartItem.delete({
        where: { id: itemId },
    });
};
exports.removeCartItem = removeCartItem;
