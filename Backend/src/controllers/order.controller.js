import Cart from "../models/cart.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

export const createOrder = async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");
  if (!cart || cart.items.length === 0)
    return res.status(400).json({ message: "cart is empty" });
  let total = 0;
  for (const item of cart.items) {
    if (item.product.stock < item.quantity)
      return res
        .status(400)
        .json({ message: `insufficient stock for ${item.product.name}` });

    item.product.stock -= item.quantity;
    await item.product.save();
    total += item.product.price * item.quantity;
  }
  const order = await Order.create({
    items: cart.items,
    total,
    customerInfo: req.body.customerInfo,
  });
  cart.items = [];
  await cart.save();
  res.status(201).json(order);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
};
export const getOrder = async (req, res) => {
  const order = await order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "order not found" });

  res.json(order);
};
