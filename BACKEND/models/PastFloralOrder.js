const mongoose = require("mongoose");

const pastFloralOrderSchema = new mongoose.Schema({
    name: { type: String , required: true },
    eventType: {
         type: String,
         enum: ["wedding" , "engagement"],
         required: true},
    date: { type: Date , required: true },
    venue: { type: String, required: true},
    description: { type: String},
      colorPalette: {
    type: [String],
    enum: [
    "snow-white", "ivory-white", "pearl-white","off-white", "cream-white",
    "baby-pink","pastel-pink", "dusty-pink", "thistel", "hot-pink",
    "bright-red", "crimson", "coral-red",  "rose-red", "maroon",
    "light-orange", "mid-orange","dark-orange",
    "pastel-yellow","bright-yellow",
    "sky-blue", "royal-blue", "navy-blue",
    "floss-green", "forest-green"
  ],
  },
  flowers: {
    type: [String],
    enum: ["roses", "lilies", "tulips"],
  },
createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("PastFloralOrder8", pastFloralOrderSchema);