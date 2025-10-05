import express from "express";
import { requireAdmin } from "./packageAdminAuth.js";
import PackageBooking from "../models/PackageBooking.js";
const router = express.Router();

// JSON reports endpoints; PDF/Excel generation handled in frontend or separate util later
router.get("/summary", requireAdmin, async (req, res) => {
	try {
		const { start, end, type } = req.query;
		const q = {};
		if (start || end) {
			q.createdAt = {};
			if (start) q.createdAt.$gte = new Date(start);
			if (end) q.createdAt.$lte = new Date(end);
		}
		const items = await PackageBooking.find(q);
		let totalRevenue = 0;
		let byType = { complete: 0, custom: 0 };
		for (const b of items) {
			totalRevenue += (b.billing?.total || 0);
			for (const p of (b.packages || [])) {
				byType[p.type] = (byType[p.type] || 0) + 1;
			}
		}
		res.json({ count: items.length, totalRevenue, byType });
	} catch (e) { res.status(500).json({ message: "Report failed" }); }
});

router.get("/by-package", requireAdmin, async (req, res) => {
	try {
		const { start, end } = req.query;
		const q = {};
		if (start || end) {
			q.createdAt = {};
			if (start) q.createdAt.$gte = new Date(start);
			if (end) q.createdAt.$lte = new Date(end);
		}
		const items = await PackageBooking.find(q);
		const map = {};
		for (const b of items) {
			for (const p of (b.packages || [])) {
				map[p.packageName] = map[p.packageName] || { count: 0, revenue: 0 };
				map[p.packageName].count += 1;
				map[p.packageName].revenue += (p.fixedPrice || 0) + (p.selectedItems || []).reduce((s, x) => s + (x.price || 0), 0);
			}
		}
		res.json(map);
	} catch (e) { res.status(500).json({ message: "Report failed" }); }
});

export default router;


