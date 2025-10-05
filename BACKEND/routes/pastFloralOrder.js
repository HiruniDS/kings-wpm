const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const PastFloralOrder = require("../models/PastFloralOrder");

// ✅ Setup disk storage to uploads folder
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // save to uploads folder (make sure this exists or use mkdirp)
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // create unique filename
  },
});

const upload = multer({ storage });

// ✅ CREATE - Add Past Floral Order
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const pastFloralOrder = new PastFloralOrder({
      ...req.body,
      images: imagePath ? [imagePath] : [], // ⬅ if you support multiple images later, keep it as an array
    });

    await pastFloralOrder.save();
    res.json({ message: "PastFloralOrder saved", pastFloralOrder });
  } catch (err) {
    console.error("Create error:", err);
    res.status(500).json({ message: "Error saving pastFloralOrder" });
  }
});

// ✅ READ - Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await PastFloralOrder.find();
    res.json(orders);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ message: "Server error fetching pastFloral orders" });
  }
});

// ✅ UPDATE - Update order with image
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) {
      updateData.images = [`/uploads/${req.file.filename}`];
    }

    const updated = await PastFloralOrder.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });

    res.json(updated);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Failed to update PastFloralOrder" });
  }
});

// ✅ DELETE - Delete order
router.delete("/:id", async (req, res) => {
  try {
    await PastFloralOrder.findByIdAndDelete(req.params.id);
    res.json({ message: "Past Floral Order deleted" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: "Error deleting pastFloral order" });
  }
});

module.exports = router;
