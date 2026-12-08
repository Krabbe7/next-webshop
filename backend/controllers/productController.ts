import { Request, Response } from "express";
import { z } from "zod";
import productService from "../services/productService";

export const getProductsController = async (req: Request, res: Response) => {
  try {
    const rawCategoryId = req.query.categoryId;
    let categoryId: number | undefined;

    if (rawCategoryId !== undefined) {
      categoryId = Number(rawCategoryId);

      if (!Number.isInteger(categoryId) || categoryId <= 0) {
        return res.status(400).json({ error: "Invalid categoryId" });
      }
    }

    const products = await productService.getAllProducts(categoryId);

    res.json(products);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "DB error",
    });
  }
};

export const getProductByIdController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const product = await productService.getProductById(id);

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.json(product);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "DB error",
    });
  }
};

const productSchema = z.object({
  category_id: z.coerce.number().int().positive(),
  name: z.string().trim().min(1).max(200),
  description: z.string().trim().max(5000).nullish(),
  price: z.coerce.number().min(0).max(1000000),
  image_url: z.string().trim().max(300).nullish(),
  stock: z.coerce.number().int().min(0).max(100000).default(0),
});

export const createProductController = async (req: Request, res: Response) => {
  const parsed = productSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: "Ugyldigt input" });
  }

  try {
    const product = await productService.createProduct(parsed.data);
    res.status(201).json(product);
  } catch (err: any) {
    // 23503 = kategorien findes ikke
    if (err?.code === "23503") {
      return res.status(400).json({ error: "Ugyldig kategori" });
    }

    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
};

export const updateProductController = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const parsed = productSchema.safeParse(req.body);

  if (!Number.isInteger(id) || id <= 0 || !parsed.success) {
    return res.status(400).json({ error: "Ugyldigt input" });
  }

  try {
    const product = await productService.updateProduct(id, parsed.data);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (err: any) {
    if (err?.code === "23503") {
      return res.status(400).json({ error: "Ugyldig kategori" });
    }

    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
};

export const deleteProductController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const product = await productService.deleteProduct(id);

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.json(product);
  } catch (err: any) {
    // 23503 = produktet er brugt i en ordre
    if (err?.code === "23503") {
      return res.status(409).json({
        error: "Produktet er solgt og kan ikke slettes.",
      });
    }

    console.error(err);

    res.status(500).json({
      error: "DB error",
    });
  }
};
