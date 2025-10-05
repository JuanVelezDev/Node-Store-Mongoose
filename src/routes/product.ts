import { Router } from "express";
import { createProduct, getProducts } from "../controllers/product";
import { validateProducts } from "../middlewares/ValidateProducts";




const router = Router();

router.post("/", validateProducts, createProduct);
router.get("/", getProducts);

export default router;