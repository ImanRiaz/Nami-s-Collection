import Order from "../models/Order.js";
import { products } from "../data/products.js";

const productLookup = new Map(products.map((product) => [product.id, product]));

export const createOrder = async (req, res, next) => {
  try {
    const { items, shipping } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    const requiredShippingFields = ["fullName", "email", "phone", "address", "city", "postalCode"];
    if (!shipping || requiredShippingFields.some((field) =>
      typeof shipping[field] !== "string" || !shipping[field].trim()
    )) {
      return res.status(400).json({ message: "Please complete all delivery details" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email)) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }
    if (!/^\d{11}$/.test(shipping.phone)) {
      return res.status(400).json({ message: "Phone number must contain exactly 11 digits" });
    }

    const orderItems = [];
    for (const item of items) {
      if (!item || typeof item !== "object") {
        return res.status(400).json({ message: "One or more cart items are invalid" });
      }
      const product = productLookup.get(Number(item.productId));
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return res.status(400).json({ message: "One or more cart items are invalid" });
      }
      orderItems.push({
        productId: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        price: product.price,
        quantity
      });
    }

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({ user: req.user._id, items: orderItems, shipping, total });
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    next(error);
  }
};
