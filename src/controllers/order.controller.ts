import { Request, Response } from "express";
import { createOrder, getOrders } from "../services/order.service";

export const placeOrder = async (req: Request, res: Response) => {

  try {

    const userId = req.user.id;

    const { paymentMethod, shippingAddress } = req.body;

    const order = await createOrder(
      userId,
      paymentMethod,
      shippingAddress
    );

    res.status(201).json(order);

  } catch (error) {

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

export const getUserOrders = async (req: Request, res: Response) => {

  try {

    const userId = req.user.id;

    const orders = await getOrders(userId);

    res.json(orders);

  } catch {

    res.status(500).json({
      message: "Failed to fetch orders"
    });

  }

};