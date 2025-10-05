const mongoose = require("mongoose");

const cakeDesignSchema = new mongoose.Schema({
  name: { type: String, required: true },
  size: { type: String, required: true },
  flavour: { type: String, required: true },
  toppings: { type: String },
  type: { type: String },
  occasion: { type: String },
  ingredients: { type: String },
  price: { type: Number, required: true },
  user: {
    _id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("CakeDesign", cakeDesignSchema);
