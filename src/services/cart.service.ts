import { prisma } from "../lib/prisma";

export const addToCart = async (
  userId: string,
  productId: string,
  quantity: number,
) => {
  // find product
  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    throw new Error("Product not found");
  }

  // find or create cart
  let cart = await prisma.cart.findFirst({
    where: { userId },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId },
    });
  }

  // check if item already exists
  const existingItem = await prisma.cartItem.findFirst({
    where: {
      cartId: cart.id,
      productId,
    },
  });

  if (existingItem) {
    return prisma.cartItem.update({
      where: { id: existingItem.id },
      data: {
        quantity: existingItem.quantity + quantity,
        totalPrice: (existingItem.quantity + quantity) * product.price,
      },
    });
  }

  return prisma.cartItem.create({
    data: {
      cartId: cart.id,
      productId,
      quantity,
      totalPrice: quantity * product.price,
    },
  });
};
export const getCart = async (userId: string) => {
  const cart = await prisma.cart.findFirst({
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
export const removeCartItem = async (itemId: string) => {
  return prisma.cartItem.delete({
    where: { id: itemId },
  });
};
