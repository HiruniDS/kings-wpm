dotenv.config();


import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import crypto from "crypto";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables


// Fix __dirname for ESModules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();
const PORT = process.env.PORT || 8070;
const MONGO_URL = process.env.MONGODB_URL;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB connection
mongoose.connect(MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connection Successful"))
.catch((err) => console.error("❌ MongoDB Connection Failed:", err.message));

// Route imports
import userRouter from "./routes/user.js";
import bookingRouter from "./routes/booking.js";
import employeeRouter from "./routes/employee.js";
import contactRouter from "./routes/contact.js";
import employeeRecordRouter from "./routes/employeeRecord.js";
import noticeRouter from "./routes/notice.js";
import floralDecorRouter from "./routes/floralDecor.js";
import pastFloralOrderRouter from "./routes/pastFloralOrder.js";
import CakeDesignRouter from "./routes/cakeDesign.js";
import CakeMarketRouter from "./routes/cakeMarket.js"
import CustomizationRouter from "./routes/customization.js"
import AppointmentRouter from "./routes/appointment.js"
import CartRouter from "./routes/cart.js";
import PackagesRouter from "./routes/packages.js";
import PackageBookingsRouter from "./routes/packageBookings.js";
import PackageReportsRouter from "./routes/packageReports.js";
import { router as PackageAdminAuthRouter } from "./routes/packageAdminAuth.js";
import PackageAdmin from "./models/PackageAdmin.js";


// Routes
app.use("/user", userRouter);
app.use("/api/booking", bookingRouter);
app.use("/api/employees", employeeRouter);
app.use("/api/contact", contactRouter);
app.use("/api/employee-records", employeeRecordRouter);
app.use("/api/notices", noticeRouter);
app.use("/api/floralDecor", floralDecorRouter);
app.use("/api/pastFloralOrders", pastFloralOrderRouter)
app.use("/api/cakeDesign", CakeDesignRouter);
app.use("/api/cake-market", CakeMarketRouter);
app.use("/api/customization", CustomizationRouter);
app.use("/api/appointment", AppointmentRouter);
app.use("/api/cart", CartRouter);

// Package Management module
app.use("/api/pm/admin", PackageAdminAuthRouter);
app.use("/api/pm/packages", PackagesRouter);
app.use("/api/pm/bookings", PackageBookingsRouter);
app.use("/api/pm/reports", PackageReportsRouter);


// PayHere IPN
app.post("/api/payhere-ipn", (req, res) => {
  const { merchant_id, order_id, payhere_amount, payhere_currency, status_code, md5sig } = req.body;
  const your_merchant_secret = "YOUR_MERCHANT_SECRET"; // Replace this with your actual merchant secret

  const localMd5Sig = crypto.createHash("md5")
    .update(
      merchant_id +
      order_id +
      payhere_amount +
      payhere_currency +
      status_code +
      crypto.createHash("md5").update(your_merchant_secret).digest("hex")
    )
    .digest("hex")
    .toUpperCase();

  if (localMd5Sig === md5sig && status_code === "2") {
    console.log("Payment confirmed for order:", order_id);
    // TODO: Update your database order status here
  } else {
    console.warn("Payment failed or signature mismatch");
  }

  res.sendStatus(200);
});

// Default route
app.get("/", (req, res) => {
  res.send("Welcome to the Event Booking API!");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
 
});

// Seed default PM admin on startup (if missing)
async function seedPmAdmin() {
  try {
    const email = process.env.PM_ADMIN_EMAIL || "pmadmin@example.com";
    const password = process.env.PM_ADMIN_PASSWORD || "PmAdmin@123";
    let admin = await PackageAdmin.findOne({ email });
    if (!admin) {
      admin = new PackageAdmin({ email, name: "PM Admin" });
      await admin.setPassword(password);
      await admin.save();
      console.log("✅ Seeded PM admin:", email);
    }
  } catch (e) {
    console.warn("PM admin seed failed", e?.message);
  }
}
seedPmAdmin();
