"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.getProductById = exports.getProducts = exports.createProduct = void 0;
const prisma_1 = require("../lib/prisma");
const createProduct = async (title, description, price, stock, productImg) => {
    const product = await prisma_1.prisma.product.create({
        data: {
            title,
            description,
            price,
            stock,
            productImg,
        },
    });
    return product;
};
exports.createProduct = createProduct;
const getProducts = async () => {
    return await prisma_1.prisma.product.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });
};
exports.getProducts = getProducts;
const getProductById = async (id) => {
    return await prisma_1.prisma.product.findUnique({
        where: { id },
    });
};
exports.getProductById = getProductById;
const deleteProduct = async (id) => {
    return await prisma_1.prisma.product.delete({
        where: { id },
    });
};
exports.deleteProduct = deleteProduct;
