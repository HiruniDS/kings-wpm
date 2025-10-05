import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import CakeMarket from "../models/CakeMarket.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Ensure upload folder exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// Get all cakes
router.get("/", async (req, res) => {
  try {
    const cakes = await CakeMarket.find().sort({ createdAt: -1 });
    res.json(cakes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new cake
router.post("/", upload.single("image"), async (req, res) => {
  const cake = new CakeMarket({
    name: req.body.name,
    size: req.body.size,
    flavour: req.body.flavour,
    topping: req.body.topping,
    occasion: req.body.occasion,
    content: req.body.content,
    price: req.body.price,
    image: req.file ? `/uploads/${req.file.filename}` : null,
  });

  try {
    const newCake = await cake.save();
    res.json(newCake);
  } catch (err) {
    console.error("Cake save error:", err);
    res.status(400).json({ message: err.message });
  }
});

export default router;
