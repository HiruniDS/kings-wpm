const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// Create new appointment
router.post("/", async (req, res) => {
  const { user } = req.body;

  if (!user || !user._id) {
    return res.status(401).json({ message: "User not found. Please log in again" });
  }

  const newAppointment = new Appointment({
    name: req.body.name,
    email: req.body.email,
    phoneNumber: req.body.phoneNumber,
    description: req.body.description,
    date: req.body.date,
    time: req.body.time,
    services: req.body.services,
    status: req.body.status || "Pending",
    user: {
      _id: user._id,
      name: user.name
    }
  });

  try {
    const saved = await newAppointment.save();
    res.json({ message: "Appointment saved successfully", appointment: saved });
  } catch (err) {
    res.status(500).send("Error saving appointment");
  }
});

// Fetch all appointments (admin)
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ date: 1 });
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching appointments" });
  }
});

// Get appointments for a specific user
router.get("/user/:userId", async (req, res) => {
  try {
    const appointments = await Appointment.find({ "user._id": req.params.userId }).sort({ date: 1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching appointments" });
  }
});

// Update an appointment by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment updated successfully", appointment: updatedAppointment });
  } catch (err) {
    res.status(500).json({ message: "Error updating appointment" });
  }
});

// Delete an appointment by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedAppointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!deletedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting appointment" });
  }
});

module.exports = router;
