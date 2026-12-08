import express from "express";
import {
  getProductsController,
  getProductByIdController,
  createProductController,
  updateProductController,
  deleteProductController,
} from "../controllers/productController";
import { authMiddleware, requireAdmin } from "../middleware/authMiddleware";

const productRoute = express.Router();

productRoute.get("/", getProductsController);
productRoute.get("/:id", getProductByIdController);
productRoute.post("/", authMiddleware, requireAdmin, createProductController);
productRoute.put("/:id", authMiddleware, requireAdmin, updateProductController);
productRoute.delete(
  "/:id",
  authMiddleware,
  requireAdmin,
  deleteProductController,
);

export default productRoute;
