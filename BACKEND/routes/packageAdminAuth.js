import express from "express";
import jwt from "jsonwebtoken";
import PackageAdmin from "../models/PackageAdmin.js";
const router = express.Router();

const JWT_SECRET = process.env.PACKAGE_ADMIN_JWT_SECRET || "pm_jwt_secret";

// Register admin (one-time/manual usage)
router.post("/register", async (req, res) => {
	try {
		const { email, password, name } = req.body;
		if (!email || !password) return res.status(400).json({ message: "Email and password required" });
		let admin = await PackageAdmin.findOne({ email });
		if (admin) return res.status(409).json({ message: "Admin already exists" });
		admin = new PackageAdmin({ email, name });
		await admin.setPassword(password);
		await admin.save();
		res.json({ message: "Admin registered" });
	} catch (err) {
		res.status(500).json({ message: "Registration failed" });
	}
});

// Login
router.post("/login", async (req, res) => {
	try {
		const { email, password } = req.body;
		const admin = await PackageAdmin.findOne({ email });
		if (!admin) return res.status(401).json({ message: "Invalid credentials" });
		const valid = await admin.validatePassword(password);
		if (!valid) return res.status(401).json({ message: "Invalid credentials" });
		const token = jwt.sign({ id: admin._id, email: admin.email }, JWT_SECRET, { expiresIn: "8h" });
		res.json({ token, admin: { id: admin._id, email: admin.email, name: admin.name } });
	} catch (err) {
		res.status(500).json({ message: "Login failed" });
	}
});

// Middleware
function requireAdmin(req, res, next) {
	const auth = req.headers.authorization || "";
	const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
	if (!token) return res.status(401).json({ message: "Missing token" });
	try {
		const decoded = jwt.verify(token, JWT_SECRET);
		req.admin = decoded;
		next();
	} catch (err) {
		return res.status(401).json({ message: "Invalid token" });
	}
}

export { router, requireAdmin };


