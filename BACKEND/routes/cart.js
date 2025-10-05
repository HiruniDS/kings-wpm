import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

// ✅ Get user's cart
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) return res.json({ success: true, cart: { items: [], customizations: [] } });
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Add cake
router.post("/:userId/add-cake", async (req, res) => {
  try {
    const { cakeId, name, size, flavour, price, image, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) cart = new Cart({ userId: req.params.userId, items: [], customizations: [] });

    const existingItem = cart.items.find((item) => item.cakeId?.toString() === cakeId);
    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      cart.items.push({ cakeId, name, size, flavour, price, image, quantity });
    }

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Add customization
router.post("/:userId/add-customization", async (req, res) => {
  try {
    const { customizationId, floralCustomization, bridalAttireCustomization, mensAttireCustomization, photoVideoCustomization, response, status } = req.body;

    let cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) cart = new Cart({ userId: req.params.userId, items: [], customizations: [] });

    // prevent duplicates
    const exists = cart.customizations.find((c) => c.customizationId?.toString() === customizationId);
    if (!exists) {
      cart.customizations.push({
        customizationId,
        floralCustomization,
        bridalAttireCustomization,
        mensAttireCustomization,
        photoVideoCustomization,
        response,
        status,
      });
    }

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Remove cake
router.delete("/:userId/remove-cake/:cakeId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter((item) => item.cakeId.toString() !== req.params.cakeId);
    await cart.save();

    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Remove customization
router.delete("/:userId/remove-customization/:customizationId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.customizations = cart.customizations.filter((c) => c.customizationId.toString() !== req.params.customizationId);
    await cart.save();

    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
