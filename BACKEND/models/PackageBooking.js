import mongoose from "mongoose";

const selectedItemSchema = new mongoose.Schema({
	category: String,
	name: String,
	option: String,
	price: Number
}, { _id: false });

const packageBookingSchema = new mongoose.Schema({
	clientName: { type: String, required: true },
	contact: { type: String, required: true },
	weddingDate: { type: Date, required: true },
	packages: [{
		packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Package' },
		packageName: String,
		type: { type: String, enum: ["complete", "custom"], required: true },
		fixedPrice: Number,
		selectedItems: [selectedItemSchema]
	}],
	billing: {
		subtotal: { type: Number, required: true },
		taxes: { type: Number, default: 0 },
		discount: { type: Number, default: 0 },
		total: { type: Number, required: true }
	},
	status: { type: String, enum: ["pending", "confirmed", "rejected"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("PackageBooking", packageBookingSchema);


