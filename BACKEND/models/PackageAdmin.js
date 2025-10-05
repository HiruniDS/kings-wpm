import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const packageAdminSchema = new mongoose.Schema({
	email: { type: String, required: true, unique: true },
	passwordHash: { type: String, required: true },
	name: { type: String }
}, { timestamps: true });

packageAdminSchema.methods.setPassword = async function(password) {
	const salt = await bcrypt.genSalt(10);
	this.passwordHash = await bcrypt.hash(password, salt);
};

packageAdminSchema.methods.validatePassword = async function(password) {
	return bcrypt.compare(password, this.passwordHash);
};

export default mongoose.model("PackageAdmin", packageAdminSchema);


