import mongoose from "mongoose";

const CartItemSchema = new mongoose.Schema({
  cakeId: { type: mongoose.Schema.Types.ObjectId, ref: "Cake" },
  name: String,
  size: String,
  flavour: String,
  price: Number,
  quantity: { type: Number, default: 1 },
  image: String,
});

const CustomizationSchema = new mongoose.Schema({
  customizationId: { type: mongoose.Schema.Types.ObjectId, ref: "Customization" },
  floralCustomization: Boolean,
  bridalAttireCustomization: Boolean,
  mensAttireCustomization: Boolean,
  photoVideoCustomization: Boolean,
  response: {
    quote: { type: Number, default: 0 },
    notes: String,
  },
  status: { type: String, default: "pending" },
});

const CartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [CartItemSchema],
    customizations: [CustomizationSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Cart", CartSchema);
