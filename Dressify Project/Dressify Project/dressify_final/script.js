/* ============================================================
   script.js — Dressify Core JavaScript
   Handles: mobile nav, auth, cart engine, toast, utils
   ============================================================ */

// ── Mobile Nav Toggle ─────────────────────────────────────────
function myMenuFunction() {
    var navbar = document.getElementById("navbar");
    if (navbar) navbar.classList.toggle("active");
}

document.addEventListener("DOMContentLoaded", function () {
    // Close mobile nav on link click
    document.querySelectorAll("#navbar li a").forEach(function (link) {
        link.addEventListener("click", function () {
            var navbar = document.getElementById("navbar");
            if (navbar && navbar.classList.contains("active")) {
                navbar.classList.remove("active");
            }
        });
    });

    updateNavAuthState();
    updateCartBadge();
});

// ── Toast Notification ────────────────────────────────────────
function showToast(message, icon) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerHTML = '<i class="fas fa-' + (icon || 'check-circle') + '"></i> ' + message;
    toast.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2800);
}

// ── Auth State ────────────────────────────────────────────────
function getCurrentUser() {
    var user = localStorage.getItem("dressify_current_user");
    return user ? JSON.parse(user) : null;
}

function updateNavAuthState() {
    var user = getCurrentUser();
    var loginItem  = document.getElementById("nav-login-item");
    var signupItem = document.getElementById("nav-signup-item");
    var userItem   = document.getElementById("nav-user-item");
    var logoutItem = document.getElementById("nav-logout-item");
    var usernameEl = document.getElementById("nav-username");

    if (user) {
        if (loginItem)  loginItem.style.display  = "none";
        if (signupItem) signupItem.style.display = "none";
        if (userItem)   userItem.style.display   = "list-item";
        if (logoutItem) logoutItem.style.display = "list-item";
        var displayName = user.role === "admin" ? "⚙ Admin" : "Hi, " + user.name.split(" ")[0];
        if (usernameEl) usernameEl.textContent   = displayName;
        if (usernameEl && user.role === "admin") usernameEl.href = "admin.html";
    } else {
        if (loginItem)  loginItem.style.display  = "list-item";
        if (signupItem) signupItem.style.display = "list-item";
        if (userItem)   userItem.style.display   = "none";
        if (logoutItem) logoutItem.style.display = "none";
    }
}

function logoutUser() {
    localStorage.removeItem("dressify_current_user");
    showToast("You have been logged out. See you again!", "sign-out-alt");
    setTimeout(function () { window.location.href = "index.html"; }, 1200);
}
// ── Admin Config ──────────────────────────────────────────────
var ADMIN_EMAIL = "shrivastavachirag00@gmail.com";

function isAdmin(email) {
    return email && email.toLowerCase().trim() === ADMIN_EMAIL.toLowerCase();
}

// ── Signup Logic ──────────────────────────────────────────────
function handleSignup(event) {
    event.preventDefault();
    var name     = document.getElementById("signup-name").value.trim();
    var email    = document.getElementById("signup-email").value.trim().toLowerCase();
    var password = document.getElementById("signup-password").value;
    var confirm  = document.getElementById("signup-confirm").value;

    clearErrors();
    var valid = true;

    if (!name || name.length < 2) { showError("err-name", "Please enter your full name (min 2 characters)."); valid = false; }
    if (!validateEmail(email)) { showError("err-email", "Please enter a valid email address."); valid = false; }
    if (isAdmin(email)) { showError("err-email", "This email is reserved. Please use a different email to sign up."); valid = false; }
    if (password.length < 6) { showError("err-password", "Password must be at least 6 characters."); valid = false; }
    if (password !== confirm) { showError("err-confirm", "Passwords do not match."); valid = false; }
    if (!valid) return;

    var users = getRegisteredUsers();
    if (users.find(function (u) { return u.email === email; })) {
        showError("err-email", "This email is already registered. Please login.");
        return;
    }

    var newUser = { name: name, email: email, password: password, role: "user" };
    users.push(newUser);
    localStorage.setItem("dressify_users", JSON.stringify(users));
    localStorage.setItem("dressify_current_user", JSON.stringify(newUser));

    showFormSuccess("signup-success", "Account created! Redirecting to home...");
    setTimeout(function () { window.location.href = "index.html"; }, 1500);
}

// ── Login Logic ───────────────────────────────────────────────
function handleLogin(event) {
    event.preventDefault();
    var email    = document.getElementById("login-email").value.trim().toLowerCase();
    var password = document.getElementById("login-password").value;

    clearErrors();
    var valid = true;
    if (!validateEmail(email)) { showError("err-login-email", "Please enter a valid email address."); valid = false; }
    if (!password) { showError("err-login-password", "Please enter your password."); valid = false; }
    if (!valid) return;

    // Admin login flow
    if (isAdmin(email)) {
        var ADMIN_PASSWORD = "Chirag@!2";
        if (password !== ADMIN_PASSWORD) {
            showError("err-login-password", "Incorrect admin password.");
            return;
        }
        var adminUser = { name: "Admin", email: email, role: "admin" };
        localStorage.setItem("dressify_current_user", JSON.stringify(adminUser));
        showFormSuccess("login-success", "Welcome, Admin! Redirecting to dashboard...");
        setTimeout(function () { window.location.href = "admin.html"; }, 1200);
        return;
    }

    // Regular user login
    var users = getRegisteredUsers();
    var user  = users.find(function (u) { return u.email === email && u.password === password; });

    if (!user) {
        showError("err-login-email", "Incorrect email or password. Please try again.");
        return;
    }

    user.role = "user";
    localStorage.setItem("dressify_current_user", JSON.stringify(user));
    showFormSuccess("login-success", "Login successful! Redirecting...");
    setTimeout(function () {
        var redirect = new URLSearchParams(window.location.search).get("redirect");
        window.location.href = redirect || "index.html";
    }, 1200);
}

// ── CART ENGINE ───────────────────────────────────────────────
function getCart() {
    var data = localStorage.getItem("dressify_cart");
    return data ? JSON.parse(data) : [];
}

function saveCart(cart) {
    localStorage.setItem("dressify_cart", JSON.stringify(cart));
    updateCartBadge();
}

/* ------------------------------------------------------------------
   migrateCartImages — re-stamps img paths from live product data.
   Runs on every page load so stale localStorage paths never show.
------------------------------------------------------------------ */
function migrateCartImages() {
    var cart = getCart();
    var changed = false;
    cart.forEach(function(item) {
        var live = getProductById(item.id);
        if (live && live.img && item.img !== live.img) {
            item.img = live.img;
            changed = true;
        }
    });
    if (changed) saveCart(cart);
}


function addToCart(productId, size, qty) {
    size = size || "M";
    qty  = qty  || 1;

    var product = getProductById(productId);
    if (!product) return;

    var cart = getCart();
    var key  = productId + "_" + size;
    var existing = cart.find(function (i) { return i.key === key; });

    if (existing) {
        existing.qty += qty;
        existing.img = product.img; // always refresh to latest path
    } else {
        cart.push({
            key: key,
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            img: product.img,
            size: size,
            qty: qty
        });
    }

    saveCart(cart);
    showToast(product.name.substring(0,30) + "... added to cart!", "shopping-cart");
}

function removeFromCart(key) {
    var cart = getCart().filter(function (i) { return i.key !== key; });
    saveCart(cart);
}

function updateQty(key, delta) {
    var cart = getCart();
    var item = cart.find(function (i) { return i.key === key; });
    if (item) {
        item.qty = Math.max(1, item.qty + delta);
        saveCart(cart);
    }
}

function getCartTotal() {
    return getCart().reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
}

function getCartCount() {
    return getCart().reduce(function (sum, i) { return sum + i.qty; }, 0);
}

function updateCartBadge() {
    var badge = document.getElementById("cart-badge");
    var count = getCartCount();
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? "flex" : "none";
    }
}

function clearCart() {
    localStorage.removeItem("dressify_cart");
    updateCartBadge();
}

// ── Helpers ───────────────────────────────────────────────────
function getRegisteredUsers() {
    var data = localStorage.getItem("dressify_users");
    return data ? JSON.parse(data) : [];
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(elementId, message) {
    var el = document.getElementById(elementId);
    if (el) { el.textContent = message; el.style.display = "block"; }
}

function clearErrors() {
    document.querySelectorAll(".form-error").forEach(function (el) {
        el.textContent = ""; el.style.display = "none";
    });
}

function showFormSuccess(elementId, message) {
    var el = document.getElementById(elementId);
    if (el) { el.textContent = message; el.style.display = "block"; }
}

function togglePasswordVisibility(inputId, iconId) {
    var input = document.getElementById(inputId);
    var icon  = document.getElementById(iconId);
    if (!input) return;
    if (input.type === "password") {
        input.type = "text";
        if (icon) icon.className = "fas fa-eye-slash";
    } else {
        input.type = "password";
        if (icon) icon.className = "fas fa-eye";
    }
}

function formatPrice(n) {
    return "₹" + n.toLocaleString("en-IN");
}

function generateOrderId() {
    return "DRS" + Date.now().toString().slice(-7) + Math.floor(Math.random()*100);
}

