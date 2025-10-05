// routes/floralDecor.js

const express = require("express");
const multer = require("multer");
const path = require("path");
const FloralDecor = require("../models/FloralDecor");

const router = express.Router();

// Set up Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Save images to 'uploads/' folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});

const upload = multer({ storage });

// -----------------------------
// CREATE FloralDecor with image
// -----------------------------
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const floralDecor = new FloralDecor({
      ...req.body,
      price: Number(req.body.price),
      manufactureCost: Number(req.body.manufactureCost),
      images: imagePath ? [imagePath] : [],
    });

    await floralDecor.save();
    res.json({ message: "FloralDecor saved", floralDecor });
  } catch (err) {
    console.error("❌ Error saving FloralDecor:", err);
    res.status(500).json({ message: "Error saving FloralDecor" });
  }
});

// -----------------------------
// GET all FloralDecor items
// -----------------------------
router.get("/", async (req, res) => {
  try {
    const floralDecor = await FloralDecor.find();
    res.json(floralDecor);
  } catch (err) {
    console.error("❌ Fetch FloralDecor failed:", err);
    res.status(500).json({ message: "Server error fetching FloralDecor" });
  }
});

// -----------------------------
// GET FloralDecor by ID
// -----------------------------
router.get("/:id", async (req, res) => {
  try {
    const request = await FloralDecor.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Floral Decor not found" });
    res.json(request);
  } catch (err) {
    console.error("❌ Fetch by ID failed:", err);
    res.status(500).json({ message: "Server error fetching Floral Decor" });
  }
});

// -----------------------------
// GET FloralDecor by type
// -----------------------------
router.get("/type/:type", async (req, res) => {
  try {
    const filtered = await FloralDecor.find({ type: req.params.type });
    res.json(filtered);
  } catch (err) {
    console.error("❌ Filter by type failed:", err);
    res.status(500).json({ error: "Failed to fetch floral decor by type" });
  }
});

// -----------------------------
// UPDATE FloralDecor with image support
// -----------------------------
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    let updateData = { ...req.body };

    // If a new image is uploaded, replace it
    if (req.file) {
      updateData.images = [`/uploads/${req.file.filename}`];
    }

    const updated = await FloralDecor.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error("❌ Update error:", err);
    res.status(500).json({ message: "Failed to update FloralDecor" });
  }
});

// -----------------------------
// DELETE FloralDecor by ID
// -----------------------------
router.delete("/:id", async (req, res) => {
  try {
    await FloralDecor.findByIdAndDelete(req.params.id);
    res.json({ message: "Floral Decor deleted!" });
  } catch (err) {
    console.error("❌ Delete error:", err);
    res.status(500).json({ message: "Error deleting Floral Decor" });
  }
});

module.exports = router;
