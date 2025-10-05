const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  hall: String,
  decor: String,
  catering: String,
  music: String,
  total: Number,
  images: [String],
   user: {
    _id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);
