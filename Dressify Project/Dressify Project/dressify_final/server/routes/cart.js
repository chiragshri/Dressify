/* ============================================================
   server/routes/cart.js
   GET    /api/cart/:userId         — get cart
   POST   /api/cart/:userId         — add item  { productId, size, qty }
   PUT    /api/cart/:userId/:key    — update qty { qty }
   DELETE /api/cart/:userId/:key    — remove item
   DELETE /api/cart/:userId         — clear cart
   ============================================================ */

const express  = require("express");
const router   = express.Router();
const db       = require("../models/dataStore");
const products = require("../models/productData");

// GET /api/cart/:userId
router.get("/:userId", (req, res) => {
    const cart = db.getCart(req.params.userId);
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    res.json({ success: true, cart, total });
});

// POST /api/cart/:userId — add item
router.post("/:userId", (req, res) => {
    const { productId, size, qty = 1 } = req.body;

    const product = products.getById(productId);
    if (!product)
        return res.status(404).json({ success: false, message: "Product not found." });

    let cart = db.getCart(req.params.userId);
    const key = `${productId}_${size}`;
    const existing = cart.find(i => i.key === key);

    if (existing) {
        existing.qty += parseInt(qty);
    } else {
        cart.push({
            key, id: product.id, name: product.name,
            brand: product.brand, price: product.price,
            img: product.img, size, qty: parseInt(qty)
        });
    }

    db.setCart(req.params.userId, cart);
    res.json({ success: true, message: "Item added to cart.", cart });
});

// PUT /api/cart/:userId/:key — update qty
router.put("/:userId/:key", (req, res) => {
    const { qty } = req.body;
    let cart = db.getCart(req.params.userId);
    const item = cart.find(i => i.key === req.params.key);

    if (!item)
        return res.status(404).json({ success: false, message: "Cart item not found." });

    item.qty = Math.max(1, parseInt(qty));
    db.setCart(req.params.userId, cart);
    res.json({ success: true, message: "Quantity updated.", cart });
});

// DELETE /api/cart/:userId/:key — remove single item
router.delete("/:userId/:key", (req, res) => {
    let cart = db.getCart(req.params.userId).filter(i => i.key !== req.params.key);
    db.setCart(req.params.userId, cart);
    res.json({ success: true, message: "Item removed.", cart });
});

// DELETE /api/cart/:userId — clear whole cart
router.delete("/:userId", (req, res) => {
    db.clearCart(req.params.userId);
    res.json({ success: true, message: "Cart cleared." });
});

module.exports = router;
