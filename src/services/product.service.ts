import { prisma } from "../lib/prisma";

export const createProduct = async (
  title: string,
  description: string,
  price: number,
  stock: number,
  productImg: string,
) => {
  const product = await prisma.product.create({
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

export const getProducts = async () => {
  return await prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getProductById = async (id: string) => {
  return await prisma.product.findUnique({
    where: { id },
  });
};

export const deleteProduct = async (id: string) => {
  return await prisma.product.delete({
    where: { id },
  });
};
