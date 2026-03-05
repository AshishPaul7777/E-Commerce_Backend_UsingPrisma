"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.getOne = exports.getAll = exports.create = void 0;
const product_service_1 = require("../services/product.service");
const create = async (req, res) => {
    try {
        const { title, description, price, stock, productImg } = req.body;
        const product = await (0, product_service_1.createProduct)(title, description, price, stock, productImg);
        res.status(201).json(product);
    }
    catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
};
exports.create = create;
const getAll = async (req, res) => {
    const products = await (0, product_service_1.getProducts)();
    res.json(products);
};
exports.getAll = getAll;
const getOne = async (req, res) => {
    const product = await (0, product_service_1.getProductById)(req.params.id);
    res.json(product);
};
exports.getOne = getOne;
const remove = async (req, res) => {
    await (0, product_service_1.deleteProduct)(req.params.id);
    res.json({
        message: "Product deleted",
    });
};
exports.remove = remove;
