import express from "express";
import Order from "../models/Order.js";
import { shopProducts } from "../../src/data/shopProducts.js";
import { sendOrderNotification } from "../services/emailService.js";

const router = express.Router();

router.post("/", async (request, response) => {
  try {
    const {
      name,
      phone,
      email,
      address,
      productId,
      size,
      quantity,
    } = request.body;

    if (
      !name?.trim() ||
      !phone?.trim() ||
      !email?.trim() ||
      !address?.trim() ||
      !productId?.trim() ||
      !size?.trim()
    ) {
      return response.status(400).json({
        message: "Please complete all required order details.",
      });
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!emailIsValid) {
      return response.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    const orderQuantity = Number(quantity);

    if (
      !Number.isInteger(orderQuantity) ||
      orderQuantity < 1 ||
      orderQuantity > 100
    ) {
      return response.status(400).json({
        message: "Quantity must be a whole number between 1 and 100.",
      });
    }

    const product = shopProducts.find((item) => item.id === productId);
    const selectedSize = product?.sizes.find((item) => item.name === size);
    const unitPrice = Number(selectedSize?.price);

    if (!product || !selectedSize || !Number.isFinite(unitPrice) || unitPrice < 0) {
      return response.status(400).json({
        message: "That product, size, or price is unavailable.",
      });
    }

    const order = await Order.create({
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      address: address.trim(),
      productId: product.id,
      productName: product.name,
      size: selectedSize.name,
      quantity: orderQuantity,
      unitPrice,
      totalPrice: unitPrice * orderQuantity,
    });
    try {
  await sendOrderNotification(order);
} catch (emailError) {
  console.error(
    "Order saved, but notification email failed:",
    emailError.message
  );
}
    return response.status(201).json({
      message: "Order request saved.",
      orderId: order._id,
    });
  } catch (error) {
    console.error("Order save failed:", error.message);
    return response.status(500).json({
      message: "We couldn’t save the order right now. Please try again.",
    });
  }
});

export default router;