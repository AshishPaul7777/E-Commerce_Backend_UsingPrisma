import { prisma } from "../lib/prisma";

export const createOrder = async (
  userId: string,
  paymentMethod: string,
  shippingAddress: string
) => {

  const cart = await prisma.cart.findFirst({
    where: { userId },
    include: {
      items: true
    }
  });

  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  const order = await prisma.order.create({
    data: {
      userId,
      paymentMethod,
      shippingAddress,
      expectedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
    }
  });

  const orderItems = cart.items.map((item: {
    productId: string;
    quantity: number;
    totalPrice: number;
  }) => ({
    orderId: order.id,
    productId: item.productId,
    quantity: item.quantity,
    totalPrice: item.totalPrice
  }));

  await prisma.orderItem.createMany({
    data: orderItems
  });

  await prisma.cartItem.deleteMany({
    where: { cartId: cart.id }
  });

  return order;

};

export const getOrders = async (userId: string) => {

  return prisma.order.findMany({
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