const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const appleSignin = require("apple-signin-auth");
const multer = require("multer");

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret"; // Use .env
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID; // from Google Cloud
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

// Multer config for file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save files to /uploads
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// ----------------------
// Signup (email/password)
// ----------------------
router.post("/signup", async (req, res) => {
  const { username, email, password, role } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id, role: newUser.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(201).json({ message: "User registered successfully!", token, user: newUser });
  } catch (err) {
    res.status(500).json("Signup failed: " + err.message);
  }
});

// ----------------------
// Login
// ----------------------
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json("Incorrect Password");

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Login successful", token, user });
  } catch (err) {
    res.status(500).json("Login failed: " + err.message);
  }
});

// ----------------------
// Google Signup/Login
// ----------------------
router.post("/google", async (req, res) => {
  const { tokenId } = req.body; // frontend sends Google credential

  try {
    // Verify token with Google
    const ticket = await client.verifyIdToken({
      idToken: tokenId,
      audience: GOOGLE_CLIENT_ID,
    });

    const { email, name } = ticket.getPayload();

    let user = await User.findOne({ email });

    if (!user) {
      // Create new user if not exists
      user = new User({
        username: name,
        email,
        password: "", // no password for Google users
        role: "customer",
      });
      await user.save();
    }

    // Generate JWT
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Google login success", token, user });
  } catch (err) {
    res.status(500).json("Google login failed: " + err.message);
  }
});


// ----------------------
// Apple Signup/Login
// ----------------------
router.post("/apple", async (req, res) => {
  const { idToken } = req.body; // frontend sends Apple idToken

  try {
    const appleResponse = await appleSignin.verifyIdToken(idToken, {
      audience: process.env.APPLE_CLIENT_ID,
      ignoreExpiration: true,
    });

    const email = appleResponse.email || `${appleResponse.sub}@appleid.com`;
    const name = appleResponse?.name || "Apple User";

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        username: name,
        email,
        password: "",
        role: "customer",
      });
      await user.save();
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Apple login success", token, user });
  } catch (err) {
    res.status(500).json("Apple login failed: " + err.message);
  }
});

// ----------------------
// Update user profile
// ----------------------
router.put("/:id", upload.single("profilePicture"), async (req, res) => {
  try {
    const { email, password } = req.body;
    const updateData = { email };

    if (req.file) {
      updateData.profilePicture = `/uploads/${req.file.filename}`;
    }

    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json({ message: "User updated", user });
  } catch (err) {
    res.status(400).send(err.message);
  }
});

module.exports = router;
