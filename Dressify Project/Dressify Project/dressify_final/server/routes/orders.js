/* ============================================================
   server/routes/orders.js
   POST /api/orders           — place order
   GET  /api/orders/:userId   — get orders by user
   GET  /api/orders/id/:orderId — single order
   ============================================================ */

const express = require("express");
const router  = express.Router();
const db      = require("../models/dataStore");

// POST /api/orders — place a new order
router.post("/", (req, res) => {
    const { userId, items, shipping, paymentMethod, discount = 0 } = req.body;

    // Basic validation
    if (!items || !items.length)
        return res.status(400).json({ success: false, message: "Cart is empty." });
    if (!shipping || !shipping.name || !shipping.phone || !shipping.address)
        return res.status(400).json({ success: false, message: "Shipping information is incomplete." });

    // Validate Indian phone number
    if (!/^[6-9]\d{9}$/.test(shipping.phone))
        return res.status(400).json({ success: false, message: "Invalid phone number." });

    // Validate pincode
    if (!/^\d{6}$/.test(shipping.pincode))
        return res.status(400).json({ success: false, message: "Invalid pincode." });

    const subtotal  = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const delivery  = subtotal >= 999 ? 0 : 99;
    const total     = Math.max(0, subtotal + delivery - discount);

    const order = db.createOrder({
        userId: userId || "guest",
        items, shipping, paymentMethod,
        subtotal, delivery, discount, total
    });

    // If userId provided, clear their server-side cart
    if (userId) db.clearCart(userId);

    res.status(201).json({
        success: true,
        message: "Order placed successfully!",
        order
    });
});

// GET /api/orders/:userId — all orders for a user
router.get("/:userId", (req, res) => {
    const orders = db.getOrdersByUser(req.params.userId);
    res.json({ success: true, count: orders.length, orders });
});

// GET /api/orders/id/:orderId — single order detail
router.get("/id/:orderId", (req, res) => {
    const order = db.getOrderById(req.params.orderId);
    if (!order)
        return res.status(404).json({ success: false, message: "Order not found." });
    res.json({ success: true, order });
});

module.exports = router;
