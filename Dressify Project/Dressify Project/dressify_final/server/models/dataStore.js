/* ============================================================
   server/models/dataStore.js
   In-memory data store (replace with MongoDB/MySQL for production)
   ============================================================ */

// In-memory users storage
let users = [
    // Seeded demo user
    { id: 1, name: "Demo User", email: "demo@dressify.in", password: "demo123", createdAt: new Date().toISOString() }
];

// In-memory cart storage (keyed by userId or sessionId)
let carts = {};

// In-memory orders storage
let orders = [];

// Auto-increment counters
let nextUserId  = 2;
let nextOrderId = 1001;

module.exports = {
    // ── Users ──────────────────────────────────────────
    getAllUsers()          { return users; },
    getUserByEmail(email)  { return users.find(u => u.email === email.toLowerCase()); },
    getUserById(id)        { return users.find(u => u.id === id); },
    createUser(data) {
        const user = {
            id: nextUserId++,
            name: data.name,
            email: data.email.toLowerCase(),
            password: data.password,   // NOTE: hash passwords in production!
            createdAt: new Date().toISOString()
        };
        users.push(user);
        return user;
    },

    // ── Cart ───────────────────────────────────────────
    getCart(userId)          { return carts[userId] || []; },
    setCart(userId, items)   { carts[userId] = items; },
    clearCart(userId)        { carts[userId] = []; },

    // ── Orders ─────────────────────────────────────────
    getAllOrders()            { return orders; },
    getOrdersByUser(userId)   { return orders.filter(o => o.userId === userId); },
    getOrderById(id)          { return orders.find(o => o.id === id); },
    createOrder(data) {
        const order = {
            id: "DRS" + (nextOrderId++),
            ...data,
            status: "confirmed",
            placedAt: new Date().toISOString()
        };
        orders.push(order);
        return order;
    }
};
