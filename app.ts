import express from "express";
import cors from "cors";
import Category from "./src/routes/category";
import Product from "./src/routes/product";

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/categories", Category);
app.use("/api/products", Product);

export default app;
