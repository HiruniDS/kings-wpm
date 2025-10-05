const express = require("express");
const multer = require("multer");
const path = require("path");
const Customization = require("../models/Customization");

const router = express.Router();

// -----------------------------
// Multer storage config
// -----------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname)),
});

const upload = multer({ storage }).fields([
  { name: "flowerImages", maxCount: 5 },
  { name: "groomsJacketImages", maxCount: 5 },
  { name: "bestManJacketImages", maxCount: 5 },
  { name: "pageBoysJacketImages", maxCount: 5 },
  { name: "attachments", maxCount: 5 },
  { name: "brideInspoImages", maxCount: 5 },
  { name: "bridesmaidsInspoImages", maxCount: 5 },
  { name: "flowerGirlsInspoImages", maxCount: 5 },
]);

// -----------------------------
// Helper: Normalize arrays/strings
// -----------------------------
const normalizeField = (value) => {
  if (value === undefined || value === null) return undefined;
  if (Array.isArray(value)) return value.length > 0 ? value : undefined;
  if (value === "") return undefined;
  return value;
};

// -----------------------------
// CREATE customization request
// -----------------------------
router.post("/", upload, async (req, res) => {
  try {
    const body = JSON.parse(req.body.data);
    const files = req.files || {};

    const flowerImages = (files.flowerImages || []).map(f => `/uploads/${f.filename}`);
    const groomsJacketImages = (files.groomsJacketImages || []).map(f => `/uploads/${f.filename}`);
    const bestManJacketImages = (files.bestManJacketImages || []).map(f => `/uploads/${f.filename}`);
    const pageBoysJacketImages = (files.pageBoysJacketImages || []).map(f => `/uploads/${f.filename}`);
    const brideInspoImages = (files.brideInspoImages || []).map(f => `/uploads/${f.filename}`);
    const bridesmaidsInspoImages = (files.bridesmaidsInspoImages || []).map(f => `/uploads/${f.filename}`);
    const flowerGirlsInspoImages = (files.flowerGirlsInspoImages || []).map(f => `/uploads/${f.filename}`);
    const attachments = (files.attachments || []).map(f => `/uploads/${f.filename}`);

    const customization = new Customization({
      ...body,
      date: body.date ? new Date(body.date) : null,
      startTime: body.startTime ? new Date(body.startTime) : null,
      endTime: body.endTime ? new Date(body.endTime) : null,

      floralCustomization: {
        ...(body.floralCustomization || {}),
        flowerImages,
      },

      mensAttireCustomization: {
        grooms: { ...(body.mensAttireCustomization?.grooms || {}), jacketImages: groomsJacketImages },
        bestMan: { ...(body.mensAttireCustomization?.bestMan || {}), jacketImages: bestManJacketImages },
        pageBoys: { ...(body.mensAttireCustomization?.pageBoys || {}), jacketImages: pageBoysJacketImages },
      },

      bridalAttireCustomization: {
        bride: { ...(body.bridalAttireCustomization?.bride || {}), InspoImages: brideInspoImages },
        bridesmaids: { ...(body.bridalAttireCustomization?.bridesmaids || {}), InspoImages: bridesmaidsInspoImages },
        flowerGirls: { ...(body.bridalAttireCustomization?.flowerGirls || {}), InspoImages: flowerGirlsInspoImages },
      },

      response: { ...(body.response || {}), attachments },

      photoVideoCustomization: {
        albumDetails: {
          pageCount:normalizeField(body.photoVideoCustomization?.albumDetails?.pageCount),
          albumSize: normalizeField(body.photoVideoCustomization?.albumDetails?.albumSize),
          boxType: normalizeField(body.photoVideoCustomization?.albumDetails?.boxType),
          pageType: normalizeField(body.photoVideoCustomization?.albumDetails?.pageType),
          coverMaterial: normalizeField(body.photoVideoCustomization?.albumDetails?.coverMaterial),
        },
        photoShoot: {
          usePartnerLocations: normalizeField(body.photoVideoCustomization?.photoShoot?.usePartnerLocations),
          customLocations: normalizeField(body.photoVideoCustomization?.photoShoot?.customLocations),
          specialShots: normalizeField(body.photoVideoCustomization?.photoShoot?.specialShots),
        },
        video: {
          videoLength: normalizeField(body.photoVideoCustomization?.video?.videoLength),
          videoStyle: normalizeField(body.photoVideoCustomization?.video?.videoStyle),
          videoAddOns: normalizeField(body.photoVideoCustomization?.video?.videoAddOns),
          videoFormat: normalizeField(body.photoVideoCustomization?.video?.videoFormat),
          videoBox: normalizeField(body.photoVideoCustomization?.video?.videoBox),
          videoResolution: normalizeField(body.photoVideoCustomization?.video?.videoResolution),
        },
      },
    });

    await customization.save();
    res.status(201).json({ success: true, customization });
  } catch (err) {
    console.error("❌ Error creating customization:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// -----------------------------
// GET all customizations
// -----------------------------
router.get("/", async (req, res) => {
  try {
    const customizations = await Customization.find();

    // Ensure 'response' is always an object
    const safeCustomizations = customizations.map(cust => {
      const custObj = cust.toObject(); // convert Mongoose doc to plain object
      if (!custObj.response || typeof custObj.response !== "object") {
        custObj.response = {
          description: "",
          alternativeOptions: "",
          quote: "",
          responseTime: new Date(),
          attachments: [],
          customerResponse: {
            status: "pending",
            customerResponseTime: null,
          },
        };
      } else {
        // Ensure nested fields exist
        custObj.response.customerResponse = custObj.response.customerResponse || {
          status: "pending",
          customerResponseTime: null,
        };
      }
      return custObj;
    });

    res.json({ success: true, customizations: safeCustomizations });
  } catch (err) {
    console.error("❌ Fetch all failed:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});




// -----------------------------
// GET customization by customer
// -----------------------------
router.get("/customer/:customerId", async (req, res) => {
  try {
    const { customerId } = req.params;
    const customizations = await Customization.find({ customerId });
    res.json({ success: true, customizations });
  } catch (err) {
    console.error("❌ Fetch customer customizations failed:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});


// -----------------------------
// GET customization by ID
// -----------------------------
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const customization = await Customization.findById(id);
    if (!customization) {
      return res.status(404).json({ success: false, error: "Customization not found" });
    }
    res.json({ success: true, customization });
  } catch (err) {
    console.error("❌ Fetch customization by ID failed:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});



// -----------------------------
// UPDATE customization
// -----------------------------
router.put("/:id", upload, async (req, res) => {
  try {
    // ✅ Parse body if sent as JSON string (from FormData)
    const body = req.body.data ? JSON.parse(req.body.data) : req.body;
    const files = req.files || {};

    // Start with a copy of body
    const updateData = { ...body };

    // -----------------------------
    // Handle file uploads
    // -----------------------------
    if (files.flowerImages) {
      updateData.floralCustomization = {
        ...(updateData.floralCustomization || {}),
        flowerImages: files.flowerImages.map(f => `/uploads/${f.filename}`),
      };
    }

    if (files.groomJacketImages) {
      updateData.mensAttireCustomization = {
        ...(updateData.mensAttireCustomization || {}),
        grooms: {
          ...(updateData.mensAttireCustomization?.grooms || {}),
          jacketImages: files.groomJacketImages.map(f => `/uploads/${f.filename}`),
        },
      };
    }

    if (files.bestManJacketImages) {
      updateData.mensAttireCustomization = {
        ...(updateData.mensAttireCustomization || {}),
        bestMan: {
          ...(updateData.mensAttireCustomization?.bestMan || {}),
          jacketImages: files.bestManJacketImages.map(f => `/uploads/${f.filename}`),
        },
      };
    }

    if (files.pageBoysJacketImages) {
      updateData.mensAttireCustomization = {
        ...(updateData.mensAttireCustomization || {}),
        pageBoys: {
          ...(updateData.mensAttireCustomization?.pageBoys || {}),
          jacketImages: files.pageBoysJacketImages.map(f => `/uploads/${f.filename}`),
        },
      };
    }

    if (files.brideInspoImages) {
      updateData.bridalAttireCustomization = {
        ...(updateData.bridalAttireCustomization || {}),
        bride: {
          ...(updateData.bridalAttireCustomization?.bride || {}),
          InspoImages: files.brideInspoImages.map(f => `/uploads/${f.filename}`),
        },
      };
    }

    if (files.bridesmaidsInspoImages) {
      updateData.bridalAttireCustomization = {
        ...(updateData.bridalAttireCustomization || {}),
        bridesmaids: {
          ...(updateData.bridalAttireCustomization?.bridesmaids || {}),
          InspoImages: files.bridesmaidsInspoImages.map(f => `/uploads/${f.filename}`),
        },
      };
    }

    if (files.flowerGirlsInspoImages) {
      updateData.bridalAttireCustomization = {
        ...(updateData.bridalAttireCustomization || {}),
        flowerGirls: {
          ...(updateData.bridalAttireCustomization?.flowerGirls || {}),
          InspoImages: files.flowerGirlsInspoImages.map(f => `/uploads/${f.filename}`),
        },
      };
    }

    if (files.attachments) {
      updateData.response = {
        ...(updateData.response || {}),
        attachments: files.attachments.map(f => `/uploads/${f.filename}`),
      };
    }

    // -----------------------------
    // Handle date fields safely
    // -----------------------------
    const safeDate = (val) => {
      if (!val) return null;
      const d = new Date(val);
      return isNaN(d.getTime()) ? null : d; // return null if invalid
    };

    updateData.startTime = safeDate(body.startTime);
    updateData.endTime = safeDate(body.endTime);
    updateData.date = safeDate(body.date);

    // -----------------------------
    // Update document in MongoDB
    // -----------------------------
    const updated = await Customization.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Customization not found for update" });
    }

    res.json({ success: true, updated });
  } catch (err) {
    console.error("❌ Update error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});


// PUT /api/customizations/:id/customer-response
router.put("/:id/customer-response", async (req, res) => {
  try {
    const { customerStatus } = req.body;

    let newMainStatus;

    // Logic: Map customer response → main status
    if (customerStatus === "confirmed") {
      newMainStatus = "confirmed";
    } else if (customerStatus === "rejected") {
      newMainStatus = "closed";
    } else if (customerStatus === "reschedule_requested") {
      newMainStatus = "responded"; 
    } else {
      newMainStatus = "responded"; 
    }

    const updated = await Customization.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          "response.customerResponse.status": customerStatus,
          "response.customerResponse.customerResponseTime": new Date(),
          status: newMainStatus,
        },
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error("Error updating customer response:", err);
    res.status(500).json({ error: "Server error" });
  }
});


// -----------------------------
// DELETE customization
// -----------------------------
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Customization.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ success: false, message: "Customization not found for delete" });
    res.json({ success: true, message: "Customization deleted" });
  } catch (err) {
    console.error("❌ Delete error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
