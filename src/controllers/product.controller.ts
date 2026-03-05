import { Request, Response } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  deleteProduct,
} from "../services/product.service";

export const create = async (req: Request, res: Response) => {
  try {
    const { title, description, price, stock, productImg } = req.body;

    const product = await createProduct(
      title,
      description,
      price,
      stock,
      productImg,
    );

    res.status(201).json(product);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const getAll = async (req: Request, res: Response) => {
  const products = await getProducts();

  res.json(products);
};

export const getOne = async (req: Request, res: Response) => {
  const product = await getProductById(req.params.id as string);

  res.json(product);
};

export const remove = async (req: Request, res: Response) => {
  await deleteProduct(req.params.id as string);

  res.json({
    message: "Product deleted",
  });
};
