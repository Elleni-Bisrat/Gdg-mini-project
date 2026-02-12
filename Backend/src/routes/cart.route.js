import express from "express";

import {
  getCart,
  addToCart,
  updateCart,
  deleteFromCart,
} from "../controllers/cart.controller.js";

const router = express.Router();

router.get("/", getCart);
router.post("/", addToCart);
router.put("/", updateCart);
router.delete("/:productId", deleteFromCart);

export default router;
