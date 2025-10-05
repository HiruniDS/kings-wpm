const mongoose = require("mongoose");


const appointmentSchema = new mongoose.Schema({
    user: {
        _id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        name: String
    },
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    phoneNumber:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    date:{
        type:Date,
        required:true,
    },
    time:{
        type:String,
        required:true,
    },
    services: [{ 
    type: String,
    enum: [
      "Floral Design",
      "Photography & Videography",
      "Bridal Attire",
      "Men’s Attire",
      "Reception Halls & Room Management",
      "Full Wedding"
    ]
  }],

  status: {
  type: String,
  enum: ["Pending", "Accepted", "Cancelled"],
  default: "Pending"
}
});

module.exports = mongoose.model("Appointment", appointmentSchema);
