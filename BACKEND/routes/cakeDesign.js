const express = require("express");
const router = express.Router();
const CakeDesign = require("../models/CakeDesign");

// Create new cake design booking
router.post("/", async (req, res) => {
  const { user } = req.body;

  if (!user || !user._id) {
    return res.status(401).json({ message: "User not found. Please log in again." });
  }

  const newCake = new CakeDesign({
    name: req.body.name,
    size: req.body.size,
    flavour: req.body.flavour,
    toppings: req.body.toppings,
    type: req.body.type,
    occasion: req.body.occasion,
    ingredients: req.body.ingredients,
    price: req.body.price,
    user: {
      _id: user._id,
      name: user.name
    }
  });

  try {
    const saved = await newCake.save();
    res.json({ message: "Order sent successfully", order: saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error sending order" });
  }
});

// Fetch all bookings (admin)
router.get("/", async (req, res) => {
  try {
    const orders = await CakeDesign.find().populate("user").sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching orders" });
  }
});

// Get bookings for a specific user
router.get("/user/:userId", async (req, res) => {
  try {
    const orders = await CakeDesign.find({ "user._id": req.params.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user's orders" });
  }
});

// Update an order
router.put("/:id", async (req, res) => {
  try {
    const updatedOrder = await CakeDesign.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json({ message: "Order updated", order: updatedOrder });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating order" });
  }
});

// Delete an order
router.delete("/:id", async (req, res) => {
  try {
    const deletedOrder = await CakeDesign.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json({ message: "Order deleted", order: deletedOrder });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting order" });
  }
});

module.exports = router;
