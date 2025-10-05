import express from "express";
import multer from "multer";
import path from "path";
import Package from "../models/Package.js";
const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(process.cwd(), "BACKEND", "uploads")),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"))
});
const upload = multer({ storage });

// Public: list packages
router.get("/", async (req, res) => {
	try {
		const items = await Package.find({ isActive: true }).sort({ name: 1 });
		res.json(items);
	} catch (e) { res.status(500).json({ message: "Failed to fetch packages" }); }
});

// Public: availability for date
router.get("/availability", async (req, res) => {
	try {
		const { date } = req.query;
		const d = new Date(date);
		const items = await Package.find({ isActive: true });
		const results = items.map(p => {
			const found = (p.availability || []).find(a => new Date(a.date).toDateString() === d.toDateString());
			return { id: p._id, name: p.name, available: found ? found.isAvailable : true };
		});
		res.json(results);
	} catch (e) { res.status(500).json({ message: "Failed to fetch availability" }); }
});

// Admin: create/update
// Note: Auth handled by main Admin dashboard; PM admin token not required here
router.post("/", upload.array("images", 6), async (req, res) => {
    try {
        const body = JSON.parse(req.body.data || "{}");
        const files = (req.files || []).map(f => `/uploads/${path.basename(f.path)}`);
        const created = await Package.create({ ...body, images: files });
        res.json(created);
    } catch (e) { res.status(400).json({ message: "Create failed", error: e.message }); }
});

router.put("/:id", upload.array("images", 6), async (req, res) => {
    try {
        const body = req.body.data ? JSON.parse(req.body.data) : req.body;
        const files = (req.files || []).map(f => `/uploads/${path.basename(f.path)}`);
        const payload = files.length ? { ...body, images: files } : body;
        const updated = await Package.findByIdAndUpdate(req.params.id, payload, { new: true });
        res.json(updated);
    } catch (e) { res.status(400).json({ message: "Update failed", error: e.message }); }
});

router.delete("/:id", async (req, res) => {
	try {
		await Package.findByIdAndDelete(req.params.id);
		res.json({ message: "Deleted" });
	} catch (e) { res.status(400).json({ message: "Delete failed", error: e.message }); }
});

export default router;


