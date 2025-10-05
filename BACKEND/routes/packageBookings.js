import express from "express";
import PackageBooking from "../models/PackageBooking.js";
import Package from "../models/Package.js";
import { requireAdmin } from "./packageAdminAuth.js";
const router = express.Router();

// Public: create booking
router.post("/", async (req, res) => {
	try {
		const { clientName, contact, weddingDate, packages, billing } = req.body;
		// basic availability check per selected packages
		const d = new Date(weddingDate);
		const selectedIds = packages.map(p => p.packageId).filter(Boolean);
		if (selectedIds.length) {
			const dbPkgs = await Package.find({ _id: { $in: selectedIds } });
			for (const p of dbPkgs) {
				const a = (p.availability || []).find(x => new Date(x.date).toDateString() === d.toDateString());
				if (a && !a.isAvailable) return res.status(409).json({ message: `Package ${p.name} not available on selected date` });
			}
		}
		const saved = await PackageBooking.create({ clientName, contact, weddingDate, packages, billing });
		res.json(saved);
	} catch (e) { res.status(400).json({ message: "Booking failed", error: e.message }); }
});

// Admin: list and manage
router.get("/", requireAdmin, async (req, res) => {
	try {
		const items = await PackageBooking.find().sort({ createdAt: -1 });
		res.json(items);
	} catch (e) { res.status(500).json({ message: "Fetch failed" }); }
});

router.patch("/:id/status", requireAdmin, async (req, res) => {
	try {
		const { status } = req.body;
		const updated = await PackageBooking.findByIdAndUpdate(req.params.id, { status }, { new: true });
		res.json(updated);
	} catch (e) { res.status(400).json({ message: "Update status failed" }); }
});

router.delete("/:id", requireAdmin, async (req, res) => {
	try {
		await PackageBooking.findByIdAndDelete(req.params.id);
		res.json({ message: "Booking deleted successfully" });
	} catch (e) { res.status(400).json({ message: "Delete failed" }); }
});

router.put("/:id", requireAdmin, async (req, res) => {
	try {
		const updated = await PackageBooking.findByIdAndUpdate(req.params.id, req.body, { new: true });
		res.json(updated);
	} catch (e) { res.status(400).json({ message: "Update failed" }); }
});

export default router;


