"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFeaturedProducts = exports.addFeaturedProduct = void 0;
const prisma_1 = require("../lib/prisma");
const addFeaturedProduct = async (productId) => {
    const featured = await prisma_1.prisma.featured.create({
        data: {
            productId
        }
    });
    return featured;
};
exports.addFeaturedProduct = addFeaturedProduct;
const getFeaturedProducts = async () => {
    return prisma_1.prisma.featured.findMany({
        include: {
            product: true
        }
    });
};
exports.getFeaturedProducts = getFeaturedProducts;
