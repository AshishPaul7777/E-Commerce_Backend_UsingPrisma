"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFeatured = exports.addFeatured = void 0;
const featured_service_1 = require("../services/featured.service");
const addFeatured = async (req, res) => {
    try {
        const { productId } = req.body;
        const featured = await (0, featured_service_1.addFeaturedProduct)(productId);
        res.status(201).json(featured);
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to add featured product"
        });
    }
};
exports.addFeatured = addFeatured;
const getFeatured = async (req, res) => {
    const products = await (0, featured_service_1.getFeaturedProducts)();
    res.json(products);
};
exports.getFeatured = getFeatured;
