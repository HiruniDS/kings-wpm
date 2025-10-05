import mongoose from "mongoose";

const availabilitySchema = new mongoose.Schema({
	date: { type: Date, required: true },
	isAvailable: { type: Boolean, default: true }
}, { _id: false });

const priceOptionSchema = new mongoose.Schema({
	name: { type: String, required: true },
	price: { type: Number, required: true }
}, { _id: false });

const subOptionSchema = new mongoose.Schema({
	name: { type: String, required: true },
	options: [priceOptionSchema]
}, { _id: false });

const subPackageSchema = new mongoose.Schema({
    category: { type: String, required: true },
    items: [subOptionSchema]
}, { _id: false });

const packageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ["complete", "custom"], required: true },
    description: { type: String },
    images: [{ type: String }],
    // For complete packages
    fixedPrice: { type: Number },
    // For custom packages
    modules: [subPackageSchema],
    availability: [availabilitySchema],
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Package", packageSchema);


