import { prisma } from "../lib/prisma";

export const addFeaturedProduct = async (productId: string) => {

  const featured = await prisma.featured.create({
    data: {
      productId
    }
  });

  return featured;
};

export const getFeaturedProducts = async () => {

  return prisma.featured.findMany({
    include: {
      product: true
    }
  });

};