import mongoose from "mongoose";

const cakeMarketSchema = new mongoose.Schema({
  name: { type: String, required: true },
  size: { type: String, required: true },
  flavour: { type: String, required: true },
  topping: { type: String, required: true },
  occasion: { type: String, required: true },
  price: { type: Number, required: true },
  content: String,
  image: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("CakeMarket", cakeMarketSchema);
