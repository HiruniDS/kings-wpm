const mongoose = require("mongoose");

// ============================
// Reusable ENUM Constants
// ============================
const COLOR_PALETTE = [
  "snow-white", "ivory-white", "pearl-white", "off-white", "cream-white",
  "baby-pink", "pastel-pink", "dusty-pink", "thistel", "hot-pink",
  "bright-red", "crimson", "coral-red", "rose-red", "maroon",
  "light-orange", "mid-orange", "dark-orange",
  "pastel-yellow", "bright-yellow",
  "sky-blue", "royal-blue", "navy-blue",
  "floss-green", "forest-green",
];

const FLOWER_TYPES = [
  "rose","carnation","chrysanthemum","orchid","lily",
  "alstroemeria","gerbera-daisy","sunflower","hydrangea","tulip",
  "babys-breath","statice","solidago","waxflower","aster",
  "anthurium","bird-of-paradise","heliconia","ginger-flower",
  "peony","ranunculus","dahlia","calla-lily","marigold",
];

const LEAF_TYPES = [
  "eucalyptus","ruscus","salal","camellia-leaf",
  "asparagus-fern","ivy","olive-branch","dusty-miller","lambs-ear",
  "monstera","palm-leaf", "fan-palm","aspidistra-leaf",
];

const JACKET_COLOR= [
  "light-maroon","medium-maroon","deep-maroon","wine-red","burgundy",
  "navy-blue","midnight-blue",
  "emerald-green","forest-green",
  "pure-white", "off-white",
  "cream","ivory",
  "light-beige","sandy-beige",
  "jet-black","charcoal-black","matte-black", 
];

const KAVANIYA_COLOR= [
  "white-silver", "white-gold", "black-gold", "black-silver", "black-bronze",
  "maroon-silver", "maroon-gold", "blue-gold", "blue-silver",
  "emerald-gold", "emerald-silver",
];

const MENS_JEWLRY= [
  "premiuim-gold", "premiuim-silver", "classic-gold", "classic-silver", "standard-gold", "standard-silver"
];

const LADIES_JEWLRY= [
  "pearl-silver","pearl-dullgold","pearl-brightgold",
    "white-silver","white-dullgold","white-brightgold",
    "magenta-silver","magenta-dullgold","magenta-brightgold",
    "rheinstone-bridalbasic","rheinstone-bridalstandard","rheinstone-bridalpremium",
    "gold-basic","gold-standard","gold-premium",
    "silver-basic","silver-standard","silver-premium",
    "rheinstone-basic","rheinstone-standard","rheinstone-premium"
];

const BOUQUET_SHAPE= [
  "short-cascade","long-cascade", "oversized","pageant","round","nosegay","pomander","posy"
];

const BOX_TYPE= [
"slipcase-box","wooden-box","leather-box","magnetic-box","glass-box"
];

const COVER_TYPE= [
"leather","linen","acrylic","wooden","glass","metallic","printed-hardcover"
];

const PARTNER_LOCATIONS= [
  "viceroy-house","nivgud-banglow","canoy-gardens","upper-eastbeach","dulbang-waterfall", "mahkanya-temple"
];

const VIDEO_BOX= [
"dvd-case","blu-ray-case","usb-wooden-box","usb-leather-box","usb-premium-box"
];



// ============================
// Sub-schemas
// ============================

// Bouquet schema 
const bouquetSchema = new mongoose.Schema({
  bouquetType: [{ type: String, enum: ["fresh", "artificial", "mix"], default: [] }],
  shape: [{ type: String, enum: BOUQUET_SHAPE , default: [] }],
  flowers: [{ type: String, enum: FLOWER_TYPES, default: [] }],
  colorPalette: [{ type: String, enum: COLOR_PALETTE, default: [] }],
}, { _id: false });

// Bridal Jewelry schema 
const bridalJewelrySchema = new mongoose.Schema({
  type: { type: String, enum: LADIES_JEWLRY, default: ""}
}, { _id: false }); 

// Bridal Attire schema 
const bridalAttireSchema = new mongoose.Schema({
  dressOption: { type: String, enum: ["shop_with_us", "rent_from_us"] },
  makeupWithUs: { type: Boolean, default: false },
  InspoImages: { type: [String], default: [] },
  bouquet: bouquetSchema,
  jewelrySet: { type: [bridalJewelrySchema], default: [] },
}, { _id: false });

// Mens Attire schema 
const mensAttireSchema = new mongoose.Schema({
  jacketImages: { type: [String], default: [] },
  jacketColor: [{ type: String, enum: JACKET_COLOR, default: [] }],
  kaviniyaColor: [{ type: String, enum: KAVANIYA_COLOR, default: [] }],
  jewelrySet: [{ type: String, enum: MENS_JEWLRY , default: [] }],
}, { _id: false });

// ============================
// Main Customization Schema
// ============================
const customizationSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  eventType: { type: String, enum: ["wedding", "engagement", "birthday", "corporate event", "other"], required: true },
  date: { type: Date, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  venue: { type: String, required: true },
  budget: { type: String, required: true },
  theme: String,
  description: String,
  urgencyLevel: { type: String, enum: ["urgent", "normal", "flexible"], default: "normal" },
  status: { type: String, enum: ["pending", "responded", "confirmed", "closed", "cancelled"], default: "pending" },
  isLocked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },

  // ============================
  // Floral Customization
  // ============================
  floralCustomization: {
  guestTableCount: Number, // number input for tables
  colorPalette: { 
    type: [String], // array to allow multiple selections
    enum: COLOR_PALETTE, 
    default: [] 
  },
  flowerTypes: { 
    type: [String], // array to allow multiple selections
    enum: FLOWER_TYPES, 
    default: [] 
  },
  leafTypes: { 
    type: [String], // array to allow multiple selections
    enum: LEAF_TYPES, 
    default: [] 
  },
  flowerImages: { 
    type: [String], // array of image URLs or filenames
    default: [],
  },
  floralDesc: String, // optional description
},

  // ============================
  // Men’s Attire Customization
  // ============================
  mensAttireCustomization: {
    grooms: mensAttireSchema,
    bestMan: mensAttireSchema,
    pageBoys: mensAttireSchema,
  },

  // ============================
  // Bridal Attire Customization
  // ============================
  bridalAttireCustomization: {
    bride: bridalAttireSchema,
    bridesmaids: bridalAttireSchema,
    flowerGirls: bridalAttireSchema,
  },

  // ============================
  // Photography & Videography
  // ============================
  photoVideoCustomization: {
    albumDetails: {
      pageCount: Number, // Number input
      albumSize: { 
        type: String, 
        enum: ["10x10", "12x12", "12x18", "10x15"], 
        default: undefined 
      },
      boxType: { 
        type: String, 
        enum: BOX_TYPE, 
        default: undefined 
      },
      pageType: { 
        type: String, 
        enum: ["matte","glossy","silk","metallic","textured"], 
        default: undefined 
      },
      coverMaterial: { 
        type: String, 
        enum:  COVER_TYPE, 
        default: undefined 
      },
    },
    photoShoot: {
      usePartnerLocations: { 
        type: String, 
        enum: PARTNER_LOCATIONS, 
        default: undefined 
      },
      customLocations: { type: String, default: "" }, // this one can stay as "" since it’s free text
      specialShots: { 
        type: String, 
        enum: ["family-formal","bride-prep","groom-prep","first-look","candid-only"], 
        default: undefined 
      },
    },
    video: {
      videoLength: { 
        type: String, 
        enum: ["short","medium","full"], 
        default: undefined 
      },
      videoStyle: { 
        type: String, 
        enum: ["cinematic","traditional","documentary","highlight-reel"], 
        default: undefined 
      },
      videoAddOns: { 
        type: String, 
        enum: ["drone-footage","teaser","raw-footage","love-story-interview","same-day-edit"], 
        default: undefined 
      },
      videoFormat: { 
        type: String, 
        enum: ["USB","online-link","DVD","Blu-ray"], 
        default: undefined 
      },
      videoBox: { 
        type: String, 
        enum: VIDEO_BOX, 
        default: undefined 
      },
      videoResolution: { 
        type: String, 
        enum: ["hd-1080p","ultra-hd-4k","8k-ultra"], 
        default: undefined 
      },
    },
  },

  // ============================
  // Response Section
  // ============================
  response: {
    description: String,
    alternativeOptions: String,
    quote: Number,
    responseTime: { type: Date, default: Date.now },
    attachments: { type: [String], default: [] },
    customerResponse: {
      status: { type: String, enum: ["pending","confirmed","rejected","reschedule_requested"], default: "pending" },
      customerResponseTime: Date,
    },
  },
});

module.exports = mongoose.model("Customization", customizationSchema);
