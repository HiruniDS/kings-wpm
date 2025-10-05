const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  role: String,
  contact: String,
  baseSalary: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  details: {
    bankName: String,
    accountNumber: String,
    dob: Date,
    nic: String,
  },
});

module.exports = mongoose.model("Employee", employeeSchema);
