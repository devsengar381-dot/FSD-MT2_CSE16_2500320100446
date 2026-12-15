const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// Add product to cart
router.post("/", async (req, res) => {
    try {
        const cart = await Cart.create(req.body);
        res.status(201).json(cart);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get cart items
router.get("/:userName", async (req, res) => {
    try {
        const cart = await Cart.find({
            userName: req.params.userName
        }).populate("productId");

        res.json(cart);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Update quantity
router.put("/:id", async (req, res) => {
    try {
        const cart = await Cart.findByIdAndUpdate(
            req.params.id,
            { quantity: req.body.quantity },
            { new: true }
        );
        res.json(cart);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Remove item
router.delete("/:id", async (req, res) => {
    try {
        await Cart.findByIdAndDelete(req.params.id);
        res.json({ message: "Item removed from cart" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;