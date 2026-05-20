/* ============================================================
   server.js — Dressify Express.js Backend
   Run:  node server.js
   ============================================================ */

const express    = require("express");
const cors       = require("cors");
const bodyParser = require("body-parser");
const path       = require("path");

const authRoutes     = require("./server/routes/auth");
const productRoutes  = require("./server/routes/products");
const cartRoutes     = require("./server/routes/cart");
const orderRoutes    = require("./server/routes/orders");

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve frontend static files
app.use(express.static(path.join(__dirname)));

// ── API Routes ────────────────────────────────────────────────
app.use("/api/auth",     authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart",     cartRoutes);
app.use("/api/orders",   orderRoutes);

// Catch-all: serve index.html for any unmatched route (SPA support)
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// ── Start Server ──────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🚀 Dressify server running at http://localhost:${PORT}`);
    console.log(`📦 API available at http://localhost:${PORT}/api`);
    console.log(`🌐 Open http://localhost:${PORT} in your browser\n`);
});
