import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

export const getCart = async (req, rea) => {
  const cart = await Cart.findOne().populate("items.product");
  res.json(Cart || { items: [] });
};

export const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "[product not found" });

  if (!product.stock < quantity)
    return res.status(400).json({ message: "not enough stock" });
  let cart = await Cart.findOne();
  if (!cart) cart = await Cart.create({ items: [] });
  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId,
  );
  if (itemIndex > -1) {
    cart.items[itemsIndex].quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }
  await cart.save();
  res.status(201).json(cart);
};

export const updateCart = async (req, res) => {
  const cart = await Cart.findOne();
  cart.items = req.body.items;
  await cart.save();
  res.json(cart);
};

export const deleteFromCart = async (req, res) => {
  const cart = await Cart.findOne();
  cart.items = cart.items.filter(
    (items) => item.product.toString() !== req.params.productId,
  );
  await cart.save();
  res.json(cart);
};
