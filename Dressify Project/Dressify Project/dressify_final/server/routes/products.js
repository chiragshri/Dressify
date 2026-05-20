/* ============================================================
   server/routes/products.js — v2.0
   GET /api/products              — all products
   GET /api/products?cat=jeans    — filter by category
   GET /api/products?q=shirt      — search
   GET /api/products?sale=true    — sale/discounted items
   GET /api/products/:id          — single product
   ============================================================ */

const express  = require("express");
const router   = express.Router();
const products = require("../models/productData");

// GET /api/products
router.get("/", (req, res) => {
  const { cat, q, sale } = req.query;
  let result;
  if (sale === "true") result = products.getSale();
  else if (q)          result = products.search(q);
  else if (cat && cat !== "all") result = products.getByCategory(cat);
  else                 result = products.getAll();
  res.json({ success: true, count: result.length, products: result });
});

// GET /api/products/:id
router.get("/:id", (req, res) => {
  const product = products.getById(req.params.id);
  if (!product)
    return res.status(404).json({ success: false, message: "Product not found." });
  res.json({ success: true, product });
});

module.exports = router;
