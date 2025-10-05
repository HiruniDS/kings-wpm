import express from "express";
import EmployeeRecord from "../models/EmployeeRecord.js";
import Employee from "../models/Employee.js";

const router = express.Router();

// create
router.post("/", async (req, res) => {
  try {
    const {
      employeeId, date, arrivalTime, leavingTime,
      lunchStartTime, lunchEndTime, otHours, otRate
    } = req.body;

    const arrival = new Date(arrivalTime);
    const leaving = new Date(leavingTime);
    const lunchStart = new Date(lunchStartTime);
    const lunchEnd = new Date(lunchEndTime);

    const totalWorkTime = (leaving - arrival - (lunchEnd - lunchStart)) / (1000 * 60 * 60);

    const employee = await Employee.findById(employeeId);
    const baseSalary = employee?.baseSalary ?? 0;
    const otSalary = otHours * otRate;
    const totalSalary = baseSalary + otSalary;

    const record = new EmployeeRecord({
      employeeId, date, arrivalTime, leavingTime,
      lunchStartTime, lunchEndTime, otHours, otRate,
      otSalary, totalWorkingHours: totalWorkTime,
      baseSalary, totalSalary
    });

    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// read all
router.get("/", async (req, res) => {
  try {
    const records = await EmployeeRecord.find()
      .populate("employeeId", "name email baseSalary") // show employee details
      .sort({ date: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// read one
router.get("/:id", async (req, res) => {
  try {
    const record = await EmployeeRecord.findById(req.params.id)
      .populate("employeeId", "name email baseSalary");
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// update
router.put("/:id", async (req, res) => {
  try {
    const updated = await EmployeeRecord.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// delete
router.delete("/:id", async (req, res) => {
  try {
    await EmployeeRecord.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
