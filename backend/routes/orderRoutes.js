const express = require("express");
const router = express.Router();
const Order = require("../models/orderModel");


// ✅ CREATE ORDER (Checkout Save)
router.post("/", async (req, res) => {
  try {
    const { cartItems, totalPrice, userEmail } = req.body;

    // ✅ Validate cart
    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        message: "Cart is empty. Cannot place order.",
      });
    }

    // ✅ Create new order
    const newOrder = new Order({
      items: cartItems,
      totalPrice,
      userEmail: userEmail || "guest",
      status: "Pending",
    });

    // ✅ Save order in MongoDB
    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: "✅ Order placed successfully!",
      order: savedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Failed to place order",
      error: error.message,
    });
  }
});


// ✅ GET ALL ORDERS (Admin / Testing)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "❌ Failed to fetch orders",
      error: error.message,
    });
  }
});


// ✅ UPDATE ORDER STATUS (Admin Feature)
router.put("/:id/status", async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({
      message: "✅ Order status updated!",
      order: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Failed to update order status",
      error: error.message,
    });
  }
});

module.exports = router;
