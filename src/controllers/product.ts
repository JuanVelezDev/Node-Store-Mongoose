import { Request, Response } from "express";
import Product from "../models/product";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const getProducts = async (_req: Request, res: Response) => {
  const products = await Product.find().populate("category");
  res.json(products);
};
