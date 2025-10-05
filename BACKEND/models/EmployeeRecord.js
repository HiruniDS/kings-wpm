import mongoose from "mongoose";

const EmployeeRecordSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  arrivalTime: Date,
  leavingTime: Date,
  lunchStartTime: Date,
  lunchEndTime: Date,

  otHours: { type: Number, default: 0 },
  otRate: { type: Number, default: 0 },
  otSalary: { type: Number, default: 0 },
  totalWorkingHours: { type: Number, default: 0 },
  baseSalary: { type: Number, default: 0 },
  totalSalary: { type: Number, default: 0 }
  
}, { timestamps: true });

export default mongoose.model("EmployeeRecord", EmployeeRecordSchema);
