const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// Create new booking
router.post("/", async (req, res) => {
  const { user } = req.body;

  if (!user || !user._id) {
    return res.status(401).json({ message: "User not found. Please log in again" });
  }

  const newBooking = new Booking({
    hall: req.body.hall,
    decor: req.body.decor,
    catering: req.body.catering,
    music: req.body.music,
    total: req.body.total,
    images: req.body.images,
    user: {
      _id: user._id,
      name: user.name
    }
  });

  try {
    const saved = await newBooking.save();
    res.json({ message: "Booking saved successfully", booking: saved });
  } catch (err) {
    res.status(500).send("Error saving booking");
  }
});


// Fetch all bookings (for admin dashboard)
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

// Get bookings for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ "user._id": req.params.userId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

module.exports = router;
