import { Request, Response } from "express";
import { addFeaturedProduct, getFeaturedProducts } from "../services/featured.service";

export const addFeatured = async (req: Request, res: Response) => {

  try {

    const { productId } = req.body;

    const featured = await addFeaturedProduct(productId);

    res.status(201).json(featured);

  } catch (error) {

    res.status(500).json({
      message: "Failed to add featured product"
    });

  }

};

export const getFeatured = async (req: Request, res: Response) => {

  const products = await getFeaturedProducts();

  res.json(products);

};