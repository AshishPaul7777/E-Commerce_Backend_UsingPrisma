import { Request, Response } from "express";
import { addToCart, getCart, removeCartItem } from "../services/cart.service";
import { addToCartSchema } from "../schemas/cart.schema";

export const add = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;

    const body = addToCartSchema.parse(req.body);

    const item = await addToCart(
      userId,
      body.productId,
      body.quantity
    );

    res.status(201).json(item);

  } catch (error) {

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

export const view = async (req: Request, res: Response) => {

  try {

    const userId = req.user.id;

    const cart = await getCart(userId);

    res.json(cart);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch cart"
    });

  }

};

export const remove = async (req: Request, res: Response) => {

  try {

    const { id } = req.params;

    await removeCartItem(id as string)

    res.json({ 
      message: "Item removed"
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to remove item"
    });

  }

};