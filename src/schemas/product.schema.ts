import { z } from "zod";

export const createProductSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(5),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  productImg: z.string().min(1)
});