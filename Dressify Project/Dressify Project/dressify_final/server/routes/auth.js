/* ============================================================
   server/routes/auth.js
   POST /api/auth/signup
   POST /api/auth/login
   ============================================================ */

const express = require("express");
const router  = express.Router();
const db      = require("../models/dataStore");

// ── POST /api/auth/signup ─────────────────────────────────────
router.post("/signup", (req, res) => {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || name.trim().length < 2)
        return res.status(400).json({ success: false, message: "Name must be at least 2 characters." });

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return res.status(400).json({ success: false, message: "Please provide a valid email." });

    if (!password || password.length < 6)
        return res.status(400).json({ success: false, message: "Password must be at least 6 characters." });

    // Check for duplicate email
    if (db.getUserByEmail(email))
        return res.status(409).json({ success: false, message: "Email is already registered." });

    const user = db.createUser({ name: name.trim(), email, password });
    const { password: _, ...safeUser } = user;   // strip password from response

    return res.status(201).json({ success: true, message: "Account created!", user: safeUser });
});

// ── POST /api/auth/login ──────────────────────────────────────
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ success: false, message: "Email and password are required." });

    const user = db.getUserByEmail(email);

    if (!user || user.password !== password)   // use bcrypt in production
        return res.status(401).json({ success: false, message: "Incorrect email or password." });

    const { password: _, ...safeUser } = user;
    return res.json({ success: true, message: "Login successful!", user: safeUser });
});

module.exports = router;
