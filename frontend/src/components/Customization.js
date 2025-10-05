import React, { useState } from "react";
import axios from "axios";
import "../assets/css/FloralRequestForm.css";
import ReplyCustomization from "./ReplyCustomization";
import CustomerCustomizations from "./CustomerCustomizations.js";
import "../assets/css/Customization.css";
import rose from "../assets/images/rose.webp";
import carnation from "../assets/images/carnation.webp";
import chrysanthemum from "../assets/images/chrysanthemum.webp";
import orchid from "../assets/images/orchid.jpg";
import lily from "../assets/images/lily.jpeg";
import alstroemeria from "../assets/images/alstroemeria.jpg";
import gerberaDaisy from "../assets/images/gerbera-daisy.jpg";
import sunflower from "../assets/images/sunflower.webp";
import hydrangea from "../assets/images/hydrangea.jpg";
import tulip from "../assets/images/tulip.jpg";
import babysBreath from "../assets/images/babys-breath.jpg";
import statice from "../assets/images/statice.jpg";
import solidago from "../assets/images/solidago.webp";
import waxflower from "../assets/images/waxflower.webp";
import aster from "../assets/images/aster.jpg";
import anthurium from "../assets/images/anthurium.jpg";
import birdOfParadise from "../assets/images/bird-of-paradise.jpg";
import heliconia from "../assets/images/heliconia.jpg";
import gingerFlower from "../assets/images/ginger-flower.webp";
import peony from "../assets/images/peony.webp";
import ranunculus from "../assets/images/ranunculus.jpg";
import dahlia from "../assets/images/dahlia.jpg";
import callaLily from "../assets/images/calla-lily.webp";
import marigold from "../assets/images/marigold.webp";
import eucalyptus from "../assets/images/eucalyptus.webp";
import ruscus from "../assets/images/ruscus.jpg";
import salal from "../assets/images/salal.jpg";
import camelliaLeaf from "../assets/images/camellia-leaf.webp";
import asparagusFern from "../assets/images/asparagus-fern.jpg";
import ivy from "../assets/images/ivy.webp";
import oliveBranch from "../assets/images/olive-branch.webp";
import dustyMiller from "../assets/images/dusty-miller.jpg";
import lambsEar from "../assets/images/lambs-ear.webp";
import monstera from "../assets/images/monstera.jpeg";
import palmLeaf from "../assets/images/palm-leaf.jpg";
import fanPalm from "../assets/images/fan-palm.jpg";
import aspidistraLeaf from "../assets/images/aspidistra-leaf.webp";
import lightMaroon from "../assets/images/light-maroon.webp";
import mediumMaroon from "../assets/images/medium-maroon.webp";
import deepMaroon from "../assets/images/deep-maroon.webp";
import wineRed from "../assets/images/wine-red.webp";
import burgundy from "../assets/images/burgundy.avif";
import navyBlue from "../assets/images/navy-blue.jpeg";
import midnightBlue from "../assets/images/midnight-blue.webp";
import emeraldGreen from "../assets/images/emerald-green.jpg";
import forestGreen from "../assets/images/forest-green.webp";
import pureWhite from "../assets/images/pure-white.webp";
import offWhite from "../assets/images/off-white.jpg";
import cream from "../assets/images/cream.jpg";
import ivory from "../assets/images/ivory.jpg";
import lightBeige from "../assets/images/light-beige.webp";
import sandyBeige from "../assets/images/sandy-beige.jpeg";
import jetBlack from "../assets/images/jet-black.jpg";
import charcoalBlack from "../assets/images/charcoal-black.jpg";
import matteBlack from "../assets/images/matte-black.jpg";
import whiteSilvers from "../assets/images/white-silver.png";
import whiteGold from "../assets/images/white-gold.png";
import blackGold from "../assets/images/black-gold.png";
import blackSilver from "../assets/images/black-silver.png";
import maroonSilver from "../assets/images/maroon-silver.png";
import maroonGold from "../assets/images/maroon-gold.png";
import blueGold from "../assets/images/blue-gold.png";
import blueSilver from "../assets/images/blue-silver.png";
import emeraldGold from "../assets/images/emerald-gold.png";
import emeraldSilver from "../assets/images/emerald-silver.png";
// Jewelry imports
import premiumGold from "../assets/images/premium-gold.png";
import premiumSilver from "../assets/images/premium-silver.png";
import classicGold from "../assets/images/classic-gold.png";
import classicSilver from "../assets/images/classic-silver.png";
import standardGold from "../assets/images/standard-gold.png";
import standardSilver from "../assets/images/standard-silver.png";
// Ladies Jewelry Images
import pearlSilver from "../assets/images/pearl-silver.png";
import pearlDullGold from "../assets/images/pearl-dullgold.png";
import pearlBrightGold from "../assets/images/pearl-brightgold.png";

import whiteSilver from "../assets/images/white-silver.jpg";
import whiteDullGold from "../assets/images/white-dullgold.jpg";
import whiteBrightGold from "../assets/images/white-brightgold.jpg";

import magentaSilver from "../assets/images/magenta-silver.jpg";
import magentaDullGold from "../assets/images/magenta-dullgold.png";
import magentaBrightGold from "../assets/images/magenta-brightgold.png";

import rheinstoneBridalBasic from "../assets/images/rheinstone-bridalbasic.png";
import rheinstoneBridalStandard from "../assets/images/rheinstone-bridalstandard.png";
import rheinstoneBridalPremium from "../assets/images/rheinstone-bridalpremium.png";

import goldBasic from "../assets/images/gold-basic.png";
import goldStandard from "../assets/images/gold-standard.png";
import goldPremium from "../assets/images/gold-premium.png";

import silverBasic from "../assets/images/silver-basic.png";
import silverStandard from "../assets/images/silver-standard.png";
import silverPremium from "../assets/images/silver-premium.png";

import rheinstoneBasic from "../assets/images/rheinstone-basic.png";
import rheinstoneStandard from "../assets/images/rheinstone-standard.png";
import rheinstonePremium from "../assets/images/rheinstone-premium.png";
// Bouquet Shape Images
import shortCascade from "../assets/images/short-cascade.jpg";
import longCascade from "../assets/images/long-cascade.jpg";
import oversized from "../assets/images/oversized.jpg";
import pageant from "../assets/images/pageant.jpg";
import round from "../assets/images/round.jpg";
import nosegay from "../assets/images/nosegay.jpg";
import pomander from "../assets/images/pomander.jpg";
import posy from "../assets/images/posy.jpg";

// Box Type imports
import slipcaseBox from "../assets/images/slipcase-box.jpg";
import woodenBox from "../assets/images/wooden-box.webp";
import leatherBox from "../assets/images/leather-box.webp";
import magneticBox from "../assets/images/magnetic-box.avif";
import glassBox from "../assets/images/glass-box.webp";

// Partner Location imports
import viceroyHouse from "../assets/images/viceroy-house.jpg";
import nivgudBanglow from "../assets/images/nivgud-banglow.jpg";
import canoyGardens from "../assets/images/canoy-gardens.avif";
import upperEastbeach from "../assets/images/upper-eastbeach.jpeg";
import dulbangWaterfall from "../assets/images/dulbang-waterfall.jpeg";
import mahkanyaTemple from "../assets/images/mahkanya-temple.jpg";

// Video Box imports
import dvdCase from "../assets/images/dvd-case.jpg";
import bluRayCase from "../assets/images/blu-ray-case.webp";
import usbWoodenBox from "../assets/images/usb-wooden-box.jpg";
import usbLeatherBox from "../assets/images/usb-leather-box.avif";
import usbPremiumBox from "../assets/images/usb-premium-box.avif";

// Cover Type imports
import leather from "../assets/images/leather.jpeg";
import linen from "../assets/images/linen.jpeg";
import acrylic from "../assets/images/acrylic.jpeg";
import wooden from "../assets/images/wooden.webp";
import glass from "../assets/images/glass.webp";
import metallic from "../assets/images/metallic.webp";
import printedHardcover from "../assets/images/printed-hardcover.jpg";

import AlbumPrintingSizes from "../assets/images/AlbumPrintingSizes.png";
import contactImg from "../assets/images/CustomizationformBack.jpg";


// --- Define constants here ---
const COLOR_PALETTE =[
  "snow-white", "ivory-white", "pearl-white", "off-white", "cream-white",
  "baby-pink", "pastel-pink", "dusty-pink", "thistel", "hot-pink",
  "bright-red", "crimson", "coral-red", "rose-red", "maroon",
  "light-orange", "mid-orange", "dark-orange",
  "pastel-yellow", "bright-yellow",
  "sky-blue", "royal-blue", "navy-blue",
  "floss-green", "forest-green",
];

const FLOWER_TYPES = [
  { name: "rose", image: rose },
  { name: "carnation", image: carnation },
  { name: "chrysanthemum", image: chrysanthemum },
  { name: "orchid", image: orchid },
  { name: "lily", image: lily },
  { name: "alstroemeria", image: alstroemeria },
  { name: "gerbera-daisy", image: gerberaDaisy },
  { name: "sunflower", image: sunflower },
  { name: "hydrangea", image: hydrangea },
  { name: "tulip", image: tulip },
  { name: "babys-breath", image: babysBreath },
  { name: "statice", image: statice },
  { name: "solidago", image: solidago },
  { name: "waxflower", image: waxflower },
  { name: "aster", image: aster },
  { name: "anthurium", image: anthurium },
  { name: "bird-of-paradise", image: birdOfParadise },
  { name: "heliconia", image: heliconia },
  { name: "ginger-flower", image: gingerFlower },
  { name: "peony", image: peony },
  { name: "ranunculus", image: ranunculus },
  { name: "dahlia", image: dahlia },
  { name: "calla-lily", image: callaLily },
  { name: "marigold", image: marigold },
];

const LEAF_TYPES = [
  { name: "eucalyptus", image: eucalyptus },
  { name: "ruscus", image: ruscus },
  { name: "salal", image: salal },
  { name: "camellia-leaf", image: camelliaLeaf },
  { name: "asparagus-fern", image: asparagusFern },
  { name: "ivy", image: ivy },
  { name: "olive-branch", image: oliveBranch },
  { name: "dusty-miller", image: dustyMiller },
  { name: "lambs-ear", image: lambsEar },
  { name: "monstera", image: monstera },
  { name: "palm-leaf", image: palmLeaf },
  { name: "fan-palm", image: fanPalm },
  { name: "aspidistra-leaf", image: aspidistraLeaf },
];

const JACKET_COLOR = [ 
  { name: "light-maroon", image: lightMaroon },
  { name: "medium-maroon", image: mediumMaroon },
  { name: "deep-maroon", image: deepMaroon },
  { name: "wine-red", image: wineRed },
  { name: "burgundy", image: burgundy },
  { name: "navy-blue", image: navyBlue },
  { name: "midnight-blue", image: midnightBlue },
  { name: "emerald-green", image: emeraldGreen },
  { name: "forest-green", image: forestGreen },
  { name: "pure-white", image: pureWhite },
  { name: "off-white", image: offWhite },
  { name: "cream", image: cream },
  { name: "ivory", image: ivory },
  { name: "light-beige", image: lightBeige },
  { name: "sandy-beige", image: sandyBeige },
  { name: "jet-black", image: jetBlack },
  { name: "charcoal-black", image: charcoalBlack },
  { name: "matte-black", image: matteBlack },
];

const KAVANIYA_COLOR = [
  { name: "white-silver", image: whiteSilvers },
  { name: "white-gold", image: whiteGold },
  { name: "black-gold", image: blackGold },
  { name: "black-silver", image: blackSilver },
  { name: "maroon-silver", image: maroonSilver },
  { name: "maroon-gold", image: maroonGold },
  { name: "blue-gold", image: blueGold },
  { name: "blue-silver", image: blueSilver },
  { name: "emerald-gold", image: emeraldGold },
  { name: "emerald-silver", image: emeraldSilver },
];

const MENS_JEWELRY = [
  { name: "premium-gold", image: premiumGold },
  { name: "premium-silver", image: premiumSilver },
  { name: "classic-gold", image: classicGold },
  { name: "classic-silver", image: classicSilver },
  { name: "standard-gold", image: standardGold },
  { name: "standard-silver", image: standardSilver },
];

const LADIES_JEWELRY = [
  { name: "pearl-silver", image: pearlSilver },
  { name: "pearl-dullgold", image: pearlDullGold },
  { name: "pearl-brightgold", image: pearlBrightGold },

  { name: "white-silver", image: whiteSilver },
  { name: "white-dullgold", image: whiteDullGold },
  { name: "white-brightgold", image: whiteBrightGold },

  { name: "magenta-silver", image: magentaSilver },
  { name: "magenta-dullgold", image: magentaDullGold },
  { name: "magenta-brightgold", image: magentaBrightGold },

  { name: "rheinstone-bridalbasic", image: rheinstoneBridalBasic },
  { name: "rheinstone-bridalstandard", image: rheinstoneBridalStandard },
  { name: "rheinstone-bridalpremium", image: rheinstoneBridalPremium },

  { name: "gold-basic", image: goldBasic },
  { name: "gold-standard", image: goldStandard },
  { name: "gold-premium", image: goldPremium },

  { name: "silver-basic", image: silverBasic },
  { name: "silver-standard", image: silverStandard },
  { name: "silver-premium", image: silverPremium },

  { name: "rheinstone-basic", image: rheinstoneBasic },
  { name: "rheinstone-standard", image: rheinstoneStandard },
  { name: "rheinstone-premium", image: rheinstonePremium },
];

const BOUQUET_SHAPE = [
  { name: "short-cascade", image: shortCascade },
  { name: "long-cascade", image: longCascade },
  { name: "oversized", image: oversized },
  { name: "pageant", image: pageant },
  { name: "round", image: round },
  { name: "nosegay", image: nosegay },
  { name: "pomander", image: pomander },
  { name: "posy", image: posy },
];

const BOX_TYPE = [
  { name: "slipcase-box", image: slipcaseBox },
  { name: "wooden-box", image: woodenBox },
  { name: "leather-box", image: leatherBox },
  { name: "magnetic-box", image: magneticBox },
  { name: "glass-box", image: glassBox },
];

const COVER_TYPE = [
  { name: "leather", image: leather },
  { name: "linen", image: linen },
  { name: "acrylic", image: acrylic },
  { name: "wooden", image: wooden },
  { name: "glass", image: glass },
  { name: "metallic", image: metallic },
  { name: "printed-hardcover", image: printedHardcover },
];

const PARTNER_LOCATIONS = [
  { name: "viceroy-house", image: viceroyHouse },
  { name: "nivgud-banglow", image: nivgudBanglow },
  { name: "canoy-gardens", image: canoyGardens },
  { name: "upper-eastbeach", image: upperEastbeach },
  { name: "dulbang-waterfall", image: dulbangWaterfall },
  { name: "mahkanya-temple", image: mahkanyaTemple },
];

const VIDEO_BOX = [
  { name: "dvd-case", image: dvdCase },
  { name: "blu-ray-case", image: bluRayCase },
  { name: "usb-wooden-box", image: usbWoodenBox },
  { name: "usb-leather-box", image: usbLeatherBox },
  { name: "usb-premium-box", image: usbPremiumBox },
];

const FIELD_LABELS = {
  // Floral Customization
  "floralCustomization.guestTableCount": "Guest Table Count ",
  "floralCustomization.colorPalette": "Color Palette",
  "floralCustomization.flowerTypes": "Flower Types",
  "floralCustomization.leafTypes": "Leaf Types",
   "floralCustomization.flowerImages": "Floral Inspo Images",
   "floralCustomization.floralDesc": "Floral Description",


  // Groom's Attire
  "mensAttireCustomization.grooms.jacketImages": "Groom Inspo Images ",
  "mensAttireCustomization.grooms.jacketColor": "Groom Jacket Color",
  "mensAttireCustomization.grooms.kaviniyaColor": "Groom Kaviniya Color",
  "mensAttireCustomization.grooms.kaviniyaColor": "Groom Kaviniya Color",
    // bestMan's Attire
  "mensAttireCustomization.bestMan.jacketImages": "BestMan Inspo Images ",
  "mensAttireCustomization.bestMan.jacketColor": "BestMans Jacket Color",
  "mensAttireCustomization.bestMan.kaviniyaColor": "BestMan Kaviniya Color",
  "mensAttireCustomization.bestMan.kaviniyaColor": "BestMan Kaviniya Color",
    // PageBoy's Attire
  "mensAttireCustomization.pageBoys.jacketImages": "PageBoy Inspo Images ",
  "mensAttireCustomization.pageBoys.jacketColor": "PageBoy Jacket Color",
  "mensAttireCustomization.pageBoys.kaviniyaColor": "PageBoy Kaviniya Color",
  "mensAttireCustomization.pageBoys.kaviniyaColor": "PageBoy Kaviniya Color",

  // Bridal Attire
  "bridalAttireCustomization.bride.dressOption": "Bride Dress Style",
  "bridalAttireCustomization.bride.makeupWithUs": "Bride Dress Color",
  "bridalAttireCustomization.bride.InspoImages": "Bride Veil Type",
  "bridalAttireCustomization.bride.jewelrySet.type": "Bride Accessories",
  "bridalAttireCustomization.bride.bouquet.bouquetType": "Bride Bouquet Type",
  "bridalAttireCustomization.bride.bouquet.shape": "Bride Bouquet Shape",
  "bridalAttireCustomization.bride.bouquet.flowers": "Bride Bouquet Flowers",
  "bridalAttireCustomization.bride.bouquet.colorPalette": "Bride Bouquet Color Palette",

  // Bridesmaid Attire
   "bridalAttireCustomization.bridesmaids.dressOption": "Bridesmaid Dress Style",
  "bridalAttireCustomization.bridesmaids.makeupWithUs": "Bridesmaid Dress Color",
  "bridalAttireCustomization.bridesmaids.InspoImages": "Bridesmaid Veil Type",
  "bridalAttireCustomization.bridesmaids.jewelrySet.type": "Bridesmaid Accessories",
  "bridalAttireCustomization.bridesmaids.bouquet.bouquetType": "Bridesmaid Bouquet Type",
  "bridalAttireCustomization.bridesmaids.bouquet.shape": "Bridesmaid Bouquet Shape",
  "bridalAttireCustomization.bridesmaids.bouquet.flowers": "Bridesmaid Bouquet Flowers",
  "bridalAttireCustomization.bridesmaids.bouquet.colorPalette": "Bridesmaid Bouquet Color Palette",

  // Flower Girl
   "bridalAttireCustomization.flowerGirls.dressOption": "Flower Girl Dress Style",
  "bridalAttireCustomization.flowerGirls.makeupWithUs": "Flower Girl Dress Color",
  "bridalAttireCustomization.flowerGirls.InspoImages": "Flower Girl Veil Type",
  "bridalAttireCustomization.flowerGirls.jewelrySet.type": "Flower Girl Accessories",
  "bridalAttireCustomization.flowerGirls.bouquet.bouquetType": "Flower Girl Bouquet Type",
  "bridalAttireCustomization.flowerGirls.bouquet.shape": "Flower Girl Bouquet Shape",
  "bridalAttireCustomization.flowerGirls.bouquet.flowers": "Flower Girl Bouquet Flowers",
  "bridalAttireCustomization.flowerGirls.bouquet.colorPalette": "Flower Girl Bouquet Color Palette",
  // 📸 Photo & Video – Album
  "photoVideoCustomization.albumDetails.albumSize": "Album Size",
  "photoVideoCustomization.albumDetails.pageCount": "Album Page Count",
  "photoVideoCustomization.albumDetails.pageType": "Album Page Type",
  "photoVideoCustomization.albumDetails.boxType": "Album Box Type",
  "photoVideoCustomization.albumDetails.coverMaterial": "Album Cover Material",

  // 📸 Photo & Video – Photoshoot
  "photoVideoCustomization.photoShoot.usePartnerLocations": "Partner Location",
  "photoVideoCustomization.photoShoot.customLocations": "Custom Locations",
  "photoVideoCustomization.photoShoot.specialShots": "Special Shots Requests",

  // 📹 Video
  "photoVideoCustomization.video.videoLength": "Video Length",
  "photoVideoCustomization.video.videoStyle": "Video Style",
  "photoVideoCustomization.video.videoAddOns": "Video AddOns ",
  "photoVideoCustomization.video.videoFormat": "Video Format",
  "photoVideoCustomization.video.videoBox": "Video Box",
  "photoVideoCustomization.video.videoResolution": "Video Resolution ",
};



const Customization = () => {
  const [step, setStep] = useState(1);
  const [section, setSection] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "wedding",
    date: "",
    startTime: "",
    endTime: "",
    venue: "",
    budget: "",
    theme: "",
    description: "",
    urgencyLevel: "normal",
    status: "pending",
    isLocked: false,

    floralCustomization: {
      guestTableCount: 0,
      colorPalette: [],
      flowerTypes: [],
      leafTypes: [],
      flowerImages: [],
      floralDesc: "",
    },

    mensAttireCustomization: {
      grooms: {
          jacketImages: [],
          jacketColor: [],
          kaviniyaColor: [],
          jewelrySet: [],
        },
      bestMan: {
          jacketImages: [],
          jacketColor: [],
          kaviniyaColor: [],
          jewelrySet: [],
        },
      pageBoys: {
          jacketImages: [],
          jacketColor: [],
          kaviniyaColor: [],
          jewelrySet: [],
        },
    },

    bridalAttireCustomization: {
      bride: {
      dressOption: "shop_with_us",     // matches schema enum
      makeupWithUs: false,
      InspoImages: [],
      bouquet: {
        bouquetType: [],
        shape: [],
        flowers: [],
        colorPalette: [],
      },
      jewelrySet: [],
    },
      bridesmaids:{
      dressOption: "shop_with_us",     // matches schema enum
      makeupWithUs: false,
      InspoImages: [],
      bouquet: {
        bouquetType: [],
        shape: [],
        flowers: [],
        colorPalette: [],
      },
      jewelrySet: [],
    },
      flowerGirls: {
      dressOption: "shop_with_us",     // matches schema enum
      makeupWithUs: false,
      InspoImages: [],
      bouquet: {
        bouquetType: [],
        shape: [],
        flowers: [],
        colorPalette: [],
      },
      jewelrySet: [],
    },
    },

    photoVideoCustomization:  {
    albumDetails: {
      pageCount: 0,
      albumSize: [],
      boxType: [],
      pageType: [],
      coverMaterial: [],
    },
    photoShoot: {
      usePartnerLocations: [],
      customLocations: [],
      specialShots: [],
    },
    video: {
      videoLength: "",
      videoStyle: [],
      videoAddOns: [],
      videoFormat: [],
      videoBox: [],
      videoResolution: [],
    },
  },

    response: {
    description: "",
    alternativeOptions: "",
    quote: "",
    responseTime: "",
    attachments: [],
    customerResponse: {
      status: "pending",
      customerResponseTime: "",
    },
  },

  });

  const handleChange = (e) => {
  const { name, value, type, checked, files } = e.target;

  const setNestedValue = (obj, keys, val) => {
    let temp = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      temp[keys[i]] = temp[keys[i]] || {};
      temp = temp[keys[i]];
    }
    temp[keys[keys.length - 1]] = val;
  };

  const keys = name.split(".");

  setFormData((prev) => {
    const copy = { ...prev };

    if (files) {
      // Files for nested fields
      setNestedValue(copy, keys, Array.from(files));
      return copy;
    }

    if (type === "checkbox") {
      // Multi-select arrays
      const lastKey = keys[keys.length - 1];
      const parent = keys.slice(0, -1).reduce((acc, k) => acc[k], copy);
      if (Array.isArray(parent[lastKey])) {
        if (checked) parent[lastKey].push(value);
        else parent[lastKey] = parent[lastKey].filter((v) => v !== value);
      } else {
        parent[lastKey] = checked;
      }
      return copy;
    }

    // Normal text/number fields
    setNestedValue(copy, keys, value);
    return copy;
  });
};

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formDataToSend = new FormData();
    const customerId = localStorage.getItem("customerId");

    if (!customerId) throw new Error("Customer not logged in");

    // Append JSON data including customerId
    formDataToSend.append(
      "data",
      JSON.stringify({ ...formData, createdAt: new Date(), customerId })
    );

    // Handle nested file fields
    const fileFields = [
      { path: formData.floralCustomization?.flowerImages, key: "flowerImages" },
      { path: formData.mensAttireCustomization?.grooms?.jacketImages, key: "groomsJacketImages" },
      { path: formData.mensAttireCustomization?.bestMan?.jacketImages, key: "bestManJacketImages" },
      { path: formData.mensAttireCustomization?.pageBoys?.jacketImages, key: "pageBoysJacketImages" },
      { path: formData.bridalAttireCustomization?.bride?.InspoImages, key: "brideInspoImages" },
      { path: formData.bridalAttireCustomization?.bridesmaids?.InspoImages, key: "bridesmaidsInspoImages" },
      { path: formData.bridalAttireCustomization?.flowerGirls?.InspoImages, key: "flowerGirlsInspoImages" },
    ];

    fileFields.forEach((field) => {
      if (field.path?.length) {
        field.path.forEach((file) => formDataToSend.append(field.key, file));
      }
    });

    // Send POST request
    const res = await axios.post(
      "http://localhost:8070/api/customization",
      formDataToSend,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    alert("Customization request submitted successfully!");

    // Reset nested file fields
    setFormData((prev) => ({
      ...prev,
      floralCustomization: { ...prev.floralCustomization, flowerlImages: []},
      mensAttireCustomization: {
        grooms: { ...prev.mensAttireCustomization.grooms, jacketImages: [] },
        bestMan: { ...prev.mensAttireCustomization.bestMan, jacketImages: [] },
        pageBoys: { ...prev.mensAttireCustomization.pageBoys, jacketImages: [] },
      },
      bridalAttireCustomization: {
        bride: { ...prev.bridalAttireCustomization.bride, InspoImages: [] },
        bridesmaids: { ...prev.bridalAttireCustomization.bridesmaids, InspoImages: [] },
        flowerGirls: { ...prev.bridalAttireCustomization.flowerGirls, InspoImages: [] },
      },
    }));

    // Reset steps/section if needed
    setStep(1);
    setSection(null);

  } catch (err) {
    console.error("❌ Submission error:", err);
    alert("Request failed: " + (err.response?.data?.error || err.message));
  }
};


const renderTableRows = (data, parentKey = "") => {
  // Helper to clean up keys so they match FIELD_LABELS
  const normalizeKey = (key) => key.replace(/\[\d+\]/g, "");

  // ❌ Keys to exclude
  const excludedKeys = [
    "response.description",
    "response.alternativeOptions",
    "response.quote",
    "response.responseTime",
    "response.customerResponse.status",
    "response.customerResponse.customerResponseTime",
  ];

  const isExcluded = (key) => excludedKeys.includes(key);

  if (typeof data === "object" && !Array.isArray(data)) {
    return Object.keys(data).map((key) => (
      <React.Fragment key={parentKey + key}>
        {renderTableRows(
          data[key],
          parentKey ? parentKey + "." + key : key
        )}
      </React.Fragment>
    ));
  } else if (Array.isArray(data)) {
    const cleanKey = normalizeKey(parentKey);

    // ✅ Special handling for flowerTypes & leafTypes
    if (cleanKey.endsWith("flowerTypes") || cleanKey.endsWith("leafTypes")) {
      if (isExcluded(cleanKey) || !data.length) return null;
      return (
        <tr key={parentKey}>
          <td className="border px-4 py-2">
            {FIELD_LABELS[cleanKey] || cleanKey}
          </td>
          <td className="border px-4 py-2">
            {data.join(", ")}
          </td>
        </tr>
      );
    }

    // Default: still map over array (for other lists)
    return data.map((item, idx) => (
      <React.Fragment key={parentKey + idx}>
        {renderTableRows(item, parentKey + "[" + idx + "]")}
      </React.Fragment>
    ));
  } else {
    const cleanKey = normalizeKey(parentKey);

    // ❌ Skip if in excluded list or value is empty
    if (isExcluded(cleanKey) || data === "" || data == null) return null;

    return (
      <tr key={parentKey}>
        <td className="border px-4 py-2">
          {FIELD_LABELS[cleanKey] || cleanKey}
        </td>
        <td className="border px-4 py-2">{String(data)}</td>
      </tr>
    );
  }
};





  return (
    <div className="ml-[20%] w-[60%] mx-auto p-6 bg-white shadow-lg rounded-2xl">
      <div className="form-container" style={{
      backgroundImage: `url(${contactImg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}>
      {/* Step 1: Basic Info */}
      {step === 1 && (
        <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
          <h2 className="text-xl font-bold">Basic Information</h2>
          {["name", "email", "phone", "venue", "budget", "theme", "description"].map((field) => (
            <div key={field} className="form-group">
              <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input
                type={field === "email" ? "email" : "text"}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                required
              />
            </div>
          ))}

          <div className="form-group">
            <label>Event Type</label>
            <select name="eventType" value={formData.eventType} onChange={handleChange} className="w-full border rounded-lg p-2" required>
              <option value="wedding">Wedding</option>
              <option value="engagement">Engagement</option>
              <option value="birthday">Birthday</option>
              <option value="corporate event">Corporate Event</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Urgency Level</label>
            <select name="urgencyLevel" value={formData.urgencyLevel} onChange={handleChange} className="w-full border rounded-lg p-2" required>
              <option value="normal">Normal</option>
              <option value="urgent">Urgent</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full border rounded-lg p-2" required />
          </div>

          <div className="form-group">
            <label>Start Time</label>
            <input type="datetime-local" name="startTime" value={formData.startTime} onChange={handleChange} className="w-full border rounded-lg p-2" required />
          </div>

          <div className="form-group">
            <label>End Time</label>
            <input type="datetime-local" name="endTime" value={formData.endTime} onChange={handleChange} className="w-full border rounded-lg p-2" required />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg">Next</button>
          </div>
        </form>
      )}

      {/* Step 2: Select Section */}
      {step === 2 && (
        <div className="step2-container">
          <h2 className="text-xl font-bold">Choose Customization Type</h2>
          <div className="step2-grid">
            {["floralCustomization", "mensAttireCustomization", "bridalAttireCustomization", "photoVideoCustomization"].map((sec) => (
              <button
                key={sec}
                onClick={() => { setSection(sec); setStep(3); }}
                className={`border rounded-xl py-4 font-semibold ${section === sec ? "bg-blue-500 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
              >
                {sec.replace(/([A-Z])/g, " $1")}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Section Form */}
      {step === 3 && (
        <div>
        

           {step === 3 && (
        <div>
          <h2 className="text-xl font-bold mb-4">Fill in {section.replace(/([A-Z])/g, " $1")}</h2>

{/* Floral Customization Section */}
{section === "floralCustomization" && (
  <div className="space-y-4">
    {/* Guest Table Count */}
    <input
      type="number"
      name="floralCustomization.guestTableCount"
      placeholder="Guest Table Count"
      value={formData.floralCustomization.guestTableCount || ""}
      onChange={handleChange}
      className="w-full border rounded-lg p-2"
    />

    {/* Color Palette (checkboxes) */}
    <div className="form-group">
      <label>Color Palette</label>
      <div className="checkboxContainer">
        {COLOR_PALETTE.map((color) => (
          <label key={color} className="colorCheckboxLabel">
            <input
              type="checkbox"
              value={color}
              checked={formData.floralCustomization.colorPalette?.includes(color)}
              onChange={() => {
                const updated = formData.floralCustomization.colorPalette?.includes(color)
                  ? formData.floralCustomization.colorPalette.filter((c) => c !== color)
                  : [...(formData.floralCustomization.colorPalette || []), color];
                setFormData((prev) => ({
                  ...prev,
                  floralCustomization: { ...prev.floralCustomization, colorPalette: updated },
                }));
              }}
            />
            <div className={`subContainer1 ${color.replace("-", "")}Box`}></div>
            {color.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
          </label>
        ))}
      </div>
    </div>

    {/* Flower Types (checkboxes) */}
    <div className="form-group">
      <label>Flower Types</label>
      <div className="checkboxContainer">
        {FLOWER_TYPES.map((flower) => (
          <label key={flower.name} className="colorCheckboxLabel">
            <input
              type="checkbox"
              value={flower.name}
              checked={formData.floralCustomization.flowerTypes?.includes(flower.name)}
              onChange={() => {
                const updated = formData.floralCustomization.flowerTypes?.includes(flower.name)
                  ? formData.floralCustomization.flowerTypes.filter((f) => f !== flower.name)
                  : [...(formData.floralCustomization.flowerTypes || []), flower.name];
                setFormData((prev) => ({
                  ...prev,
                  floralCustomization: {
                    ...prev.floralCustomization,
                    flowerTypes: updated,
                  },
                }));
              }}
            />

            {/* Sub-container for flower preview (like color palette box) */}
            <div className="subContainer2">
              {flower.image && (
                <img
                  src={flower.image}
                  alt={flower.name}
                  className="flowerLeafImages"
                />
              )}
            </div>

            {flower.name.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
          </label>
        ))}
      </div>
    </div>


    {/* Leaf Types (checkboxes) */}
<div className="form-group">
  <label>Leaf Types</label>
  <div className="checkboxContainer">
    {LEAF_TYPES.map((leaf) => (
      <label
        key={leaf.name}
        className="colorCheckboxLabel flex items-center space-x-2"
      >
        <input
          type="checkbox"
          value={leaf.name}
          checked={formData.floralCustomization.leafTypes?.includes(leaf.name)}
          onChange={() => {
            const updated = formData.floralCustomization.leafTypes?.includes(leaf.name)
              ? formData.floralCustomization.leafTypes.filter(
                  (l) => l !== leaf.name
                )
              : [...(formData.floralCustomization.leafTypes || []), leaf.name];
            setFormData((prev) => ({
              ...prev,
              floralCustomization: {
                ...prev.floralCustomization,
                leafTypes: updated,
              },
            }));
          }}
        />
        {/* Show leaf image if exists */}
        {leaf.image && (
          <img
            src={leaf.image}
            alt={leaf.name}
            className="flowerLeafImages"
          />
        )}
        <span>
          {leaf.name.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
        </span>
      </label>
    ))}
  </div>
</div>

    {/* Floral Images (max 3) */}
<div className="form-group">
  <label>Floral Images (Max 3)</label>
  <input
    type="file"
    name="flowerImages" // must match Multer field
    multiple
    accept="image/*"
    onChange={(e) => {
      const files = Array.from(e.target.files).slice(0, 3); // limit to 3
      setFormData((prev) => ({
        ...prev,
        floralCustomization: { ...prev.floralCustomization, flowerImages: files },
      }));
    }}
    className="w-full border rounded-lg p-2"
  />
</div>


    {/* Special Notes / Description */}
    <textarea
      name="floralCustomization.floralDesc"
      placeholder="Special Notes"
      value={formData.floralCustomization.floralDesc || ""}
      onChange={handleChange}
      className="w-full border rounded-lg p-2"
    />
  </div>
)}


{/* Men’s Attire Section */}
{section === "mensAttireCustomization" && (
  <div className="space-y-8">

    {/* Groom Section */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Groom</h3>

      {/* Jacket Images */}
      <input
        type="file"
        name="groomsJacketImages" // match backend field name
        multiple
        accept="image/*"
        onChange={(e) =>
          setFormData(prev => ({
            ...prev,
            mensAttireCustomization: {
              ...prev.mensAttireCustomization,
              grooms: {
                ...prev.mensAttireCustomization.grooms,
                jacketImages: Array.from(e.target.files),
              },
            },
          }))
        }
      />


      {/* Groom Jacket Color */}
      <div className="form-group">
        <label className="jacketLabel">Groom Jacket Color</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {JACKET_COLOR.map((jacket) => (
            <label key={`groom-${jacket.name}`} className="jacketOption">
        <input
          type="radio"
          name="groomJacketColor"
          value={jacket.name}
          checked={formData.mensAttireCustomization.grooms?.jacketColor?.[0] === jacket.name}
          onChange={() =>
            setFormData((prev) => ({
              ...prev,
              mensAttireCustomization: {
                ...prev.mensAttireCustomization,
                grooms: { ...prev.mensAttireCustomization.grooms, jacketColor: [jacket.name] },
              },
            }))
          }
        />
        <span className="jacketImageWrapper">
          <img src={jacket.image} alt={jacket.name} className="flowerLeafImages" />
        </span>
        <span className="text-sm mt-1">
          {jacket.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
        </span>
      </label>

          ))}
        </div>
      </div>

      {/* Groom Kaviniya Color */}
      <div className="form-group">
        <label className="jacketLabel">Kaviniya Color</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {KAVANIYA_COLOR.map((kavaniya) => (
            <label
              key={`kavaniya-${kavaniya.name}`}
              className={`jacketOption ${
                formData.mensAttireCustomization.grooms?.kaviniyaColor?.[0] === kavaniya.name
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="groomKaviniyaColor"
                value={kavaniya.name}
                checked={formData.mensAttireCustomization.grooms?.kaviniyaColor?.[0] === kavaniya.name}
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    mensAttireCustomization: {
                      ...prev.mensAttireCustomization,
                      grooms: { 
                        ...prev.mensAttireCustomization.grooms, 
                        kaviniyaColor: [kavaniya.name] 
                      },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img
                  src={kavaniya.image}
                  alt={kavaniya.name}
                  className="flowerLeafImages"
                />
              </span>
              <span className="text-sm mt-1">
                {kavaniya.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Groom Jewelry */}
      <div className="form-group">
        <label className="jacketLabel">Groom Jewelry</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {MENS_JEWELRY.map((jewelry) => (
            <label
              key={`groom-jewelry-${jewelry.name}`}
              className={`jacketOption ${
                formData.mensAttireCustomization.grooms?.jewelrySet?.[0] === jewelry.name
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="groomJewelry"
                value={jewelry.name}
                checked={formData.mensAttireCustomization.grooms?.jewelrySet?.[0] === jewelry.name}
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    mensAttireCustomization: {
                      ...prev.mensAttireCustomization,
                      grooms: {
                        ...prev.mensAttireCustomization.grooms,
                        jewelrySet: [jewelry.name],
                      },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img src={jewelry.image} alt={jewelry.name} className="flowerLeafImages" />
              </span>
              <span className="text-sm mt-1">
                {jewelry.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>


    </div>

    {/* Best Man Section */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Best Man</h3>

        {/* Jacket Images */}
      <input
        type="file"
        name="bestManJacketImages" // must exactly match backend field name
        multiple
        accept="image/*"
        onChange={(e) =>
          setFormData(prev => ({
            ...prev,
            mensAttireCustomization: {
              ...prev.mensAttireCustomization,
              bestMan: {
                ...prev.mensAttireCustomization.bestMan,
                jacketImages: Array.from(e.target.files),
              },
            },
          }))
        }
      />

      {/*jacket collor*/}
      <div className="form-group">
        <label className="jacketLabel">Best Man Jacket Color</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {JACKET_COLOR.map((jacket) => (
            <label
              key={`bestman-${jacket.name}`}
              className={`jacketOption ${
                formData.mensAttireCustomization.bestMan?.jacketColor?.[0] === jacket.name
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="bestManJacketColor"
                value={jacket.name}
                checked={formData.mensAttireCustomization.bestMan?.jacketColor?.[0] === jacket.name}
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    mensAttireCustomization: {
                      ...prev.mensAttireCustomization,
                      bestMan: { ...prev.mensAttireCustomization.bestMan, jacketColor: [jacket.name] },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img src={jacket.image} alt={jacket.name} className="flowerLeafImages" />
              </span>
              <span className="text-sm mt-1">
                {jacket.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Best Man Kaviniya Color */}
      <div className="form-group">
        <label className="jacketLabel">Best Man Kaviniya Color</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {KAVANIYA_COLOR.map((kavaniya) => (
            <label
              key={`bestman-kavaniya-${kavaniya.name}`}
              className={`jacketOption ${
                formData.mensAttireCustomization.bestMan?.kaviniyaColor?.[0] === kavaniya.name
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="bestManKaviniyaColor"
                value={kavaniya.name}
                checked={formData.mensAttireCustomization.bestMan?.kaviniyaColor?.[0] === kavaniya.name}
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    mensAttireCustomization: {
                      ...prev.mensAttireCustomization,
                      bestMan: { 
                        ...prev.mensAttireCustomization.bestMan, 
                        kaviniyaColor: [kavaniya.name] 
                      },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img src={kavaniya.image} alt={kavaniya.name} className="flowerLeafImages" />
              </span>
              <span className="text-sm mt-1">
                {kavaniya.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Best Man Jewelry */}
      <div className="form-group">
        <label className="jacketLabel">Best Man Jewelry</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {MENS_JEWELRY.map((jewelry) => (
            <label
              key={`bestman-jewelry-${jewelry.name}`}
              className={`jacketOption ${
                formData.mensAttireCustomization.bestMan?.jewelrySet?.[0] === jewelry.name
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="bestManJewelry"
                value={jewelry.name}
                checked={formData.mensAttireCustomization.bestMan?.jewelrySet?.[0] === jewelry.name}
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    mensAttireCustomization: {
                      ...prev.mensAttireCustomization,
                      bestMan: {
                        ...prev.mensAttireCustomization.bestMan,
                        jewelrySet: [jewelry.name],
                      },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img src={jewelry.image} alt={jewelry.name} className="flowerLeafImages" />
              </span>
              <span className="text-sm mt-1">
                {jewelry.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>

    </div>

    {/* Page Boys Section */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Page Boys</h3>

       {/* Jacket Images */}
    <input
      type="file"
      name="pageBoysJacketImages" // must exactly match backend field name
      multiple
      accept="image/*"
      onChange={(e) =>
        setFormData(prev => ({
          ...prev,
          mensAttireCustomization: {
            ...prev.mensAttireCustomization,
            pageBoys: {
              ...prev.mensAttireCustomization.pageBoys,
              jacketImages: Array.from(e.target.files),
            },
          },
        }))
      }
    />

    {/* Page Boys Jacket Color */}
    <div className="form-group">
      <label className="jacketLabel">Page Boys Jacket Color</label>
      <div className="checkboxContainer flex flex-wrap gap-2">
        {JACKET_COLOR.map((jacket) => (
          <label
            key={`pageboys-${jacket.name}`}
            className={`jacketOption ${
              formData.mensAttireCustomization.pageBoys?.jacketColor?.[0] === jacket.name
                ? "selected"
                : ""
            }`}
          >
            <input
              type="radio"
              name="pageBoysJacketColor"
              value={jacket.name}
              checked={formData.mensAttireCustomization.pageBoys?.jacketColor?.[0] === jacket.name}
              onChange={() =>
                setFormData((prev) => ({
                  ...prev,
                  mensAttireCustomization: {
                    ...prev.mensAttireCustomization,
                    pageBoys: { ...prev.mensAttireCustomization.pageBoys, jacketColor: [jacket.name] },
                  },
                }))
              }
            />
            <span className="jacketImageWrapper">
              <img src={jacket.image} alt={jacket.name} className="flowerLeafImages" />
            </span>
            <span className="text-sm mt-1">
              {jacket.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
          </label>
        ))}
      </div>
    </div>

    {/* Page Boys Kaviniya Color */}
    <div className="form-group">
      <label className="jacketLabel">Page Boys Kaviniya Color</label>
      <div className="checkboxContainer flex flex-wrap gap-2">
        {KAVANIYA_COLOR.map((kavaniya) => (
          <label
            key={`pageboys-kavaniya-${kavaniya.name}`}
            className={`jacketOption ${
              formData.mensAttireCustomization.pageBoys?.kaviniyaColor?.[0] === kavaniya.name
                ? "selected"
                : ""
            }`}
          >
            <input
              type="radio"
              name="pageBoysKaviniyaColor"
              value={kavaniya.name}
              checked={formData.mensAttireCustomization.pageBoys?.kaviniyaColor?.[0] === kavaniya.name}
              onChange={() =>
                setFormData((prev) => ({
                  ...prev,
                  mensAttireCustomization: {
                    ...prev.mensAttireCustomization,
                    pageBoys: { 
                      ...prev.mensAttireCustomization.pageBoys, 
                      kaviniyaColor: [kavaniya.name] 
                    },
                  },
                }))
              }
            />
            <span className="jacketImageWrapper">
              <img src={kavaniya.image} alt={kavaniya.name} className="flowerLeafImages" />
            </span>
            <span className="text-sm mt-1">
              {kavaniya.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
          </label>
        ))}
      </div>
    </div>

    {/* Page Boys Jewelry */}
    <div className="form-group">
      <label className="jacketLabel">Page Boys Jewelry</label>
      <div className="checkboxContainer flex flex-wrap gap-2">
        {MENS_JEWELRY.map((jewelry) => (
          <label
            key={`pageboy-jewelry-${jewelry.name}`}
            className={`jacketOption ${
              formData.mensAttireCustomization.pageBoys?.jewelrySet?.[0] === jewelry.name
                ? "selected"
                : ""
            }`}
          >
            <input
              type="radio"
              name="pageBoysJewelry"
              value={jewelry.name}
              checked={formData.mensAttireCustomization.pageBoys?.jewelrySet?.[0] === jewelry.name}
              onChange={() =>
                setFormData((prev) => ({
                  ...prev,
                  mensAttireCustomization: {
                    ...prev.mensAttireCustomization,
                    pageBoys: {
                      ...prev.mensAttireCustomization.pageBoys,
                      jewelrySet: [jewelry.name],
                    },
                  },
                }))
              }
            />
            <span className="jacketImageWrapper">
              <img src={jewelry.image} alt={jewelry.name} className="flowerLeafImages" />
            </span>
            <span className="text-sm mt-1">
              {jewelry.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
          </label>
        ))}
      </div>
    </div>

    </div>
  </div>
)}


{/* Bridal Attire Section */}
{section === "bridalAttireCustomization" && (
  <div className="space-y-8">

    {/* Bride Section */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Bride</h3>

      {/* Dress Option */}
      <select
        name="bridalAttireCustomization.bride.dressOption"
        value={formData.bridalAttireCustomization.bride?.dressOption || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Dress Option</option>
        <option value="shop_with_us">Shop With Us</option>
        <option value="rent_from_us">Rent From Us</option>
      </select>

      {/* Bride Makeup */}
      <label className="makeupWithUs">
        <input
          type="checkbox"
          name="bridalAttireCustomization.bride.makeupWithUs"
          checked={formData.bridalAttireCustomization.bride?.makeupWithUs || false}
          onChange={(e) => {
            const checked = e.target.checked;
            setFormData((prev) => ({
              ...prev,
              bridalAttireCustomization: {
                ...prev.bridalAttireCustomization,
                bride: { 
                  ...prev.bridalAttireCustomization.bride, 
                  makeupWithUs: checked 
                },
              }
            }));
          }}
        />
        <span>Bride Makeup with us</span>
      </label>

      {/* Bouquet Type */}
      <select
        name="bridalAttireCustomization.bride.bouquet.bouquetType"
        value={formData.bridalAttireCustomization.bride?.bouquet?.bouquetType || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Bouquet Type</option>
        <option value="fresh">Fresh</option>
        <option value="artificial">Artificial</option>
        <option value="mix">Mix</option>
      </select>

      {/* Bride Bouquet Shape */}
      <div className="form-group">
        <label className="jacketLabel">Bride Bouquet Shape</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {BOUQUET_SHAPE.map((shape) => (
            <label key={`bride-bouquet-${shape.name}`} className="jacketOption">
              <input
                type="radio"
                name="brideBouquetShape"
                value={shape.name}
                checked={
                  formData.bridalAttireCustomization.bride?.bouquet?.shape === shape.name
                }
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      bride: {
                        ...prev.bridalAttireCustomization.bride,
                        bouquet: {
                          ...prev.bridalAttireCustomization.bride?.bouquet,
                          shape: shape.name,
                        },
                      },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img
                  src={shape.image}
                  alt={shape.name}
                  className="flowerLeafImages"
                />
              </span>
              <span className="text-sm mt-1">
                {shape.name
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>



      {/* Bridal Bouquet - Color Palette */}
      <div className="form-group">
        <label>Bridal Bouquet Color Palette</label>
        <div className="checkboxContainer">
          {COLOR_PALETTE.map((bridalColor) => (
            <label
              key={`bridal-color-${bridalColor}`}
              className="colorCheckboxLabel"
            >
              <input
                type="checkbox"
                value={bridalColor}
                checked={formData.bridalAttireCustomization.bride?.bouquet?.colorPalette?.includes(
                  bridalColor
                )}
                onChange={() => {
                  const updated =
                    formData.bridalAttireCustomization.bride?.bouquet?.colorPalette?.includes(
                      bridalColor
                    )
                      ? formData.bridalAttireCustomization.bride?.bouquet?.colorPalette.filter(
                          (c) => c !== bridalColor
                        )
                      : [
                          ...(formData.bridalAttireCustomization.bride?.bouquet?.colorPalette || []),
                          bridalColor,
                        ];
                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      bride: {
                        ...prev.bridalAttireCustomization.bride,
                        bouquet: {
                          ...prev.bridalAttireCustomization.bride?.bouquet,
                          colorPalette: updated,
                        },
                      },
                    },
                  }));
                }}
              />

              {/* Small color box preview */}
              <div className={`subContainer1 ${bridalColor.replace("-", "")}Box`}></div>
              {bridalColor.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </label>
          ))}
        </div>
      </div>

      {/* Bride Bouquet Flowers (checkboxes) */}
      <div className="form-group">
        <label>Bride Bouquet Flowers</label>
        <div className="checkboxContainer">
          {FLOWER_TYPES.map((bridalFlower) => (
            <label
              key={`bride-bouquet-${bridalFlower.name}`}
              className="colorCheckboxLabel"
            >
              <input
                type="checkbox"
                value={bridalFlower.name}
                checked={formData.bridalAttireCustomization.bride?.bouquet?.flowers?.includes(
                  bridalFlower.name
                )}
                onChange={() => {
                  const updated =
                    formData.bridalAttireCustomization.bride?.bouquet?.flowers?.includes(
                      bridalFlower.name
                    )
                      ? formData.bridalAttireCustomization.bride?.bouquet?.flowers.filter(
                          (f) => f !== bridalFlower.name
                        )
                      : [
                          ...(formData.bridalAttireCustomization.bride?.bouquet?.flowers ||
                            []),
                          bridalFlower.name,
                        ];

                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      bride: {
                        ...prev.bridalAttireCustomization.bride,
                        bouquet: {
                          ...prev.bridalAttireCustomization.bride?.bouquet,
                          flowers: updated,
                        },
                      },
                    },
                  }));
                }}
              />

              {/* Sub-container for flower preview */}
              <div className="subContainer2">
                {bridalFlower.image && (
                  <img
                    src={bridalFlower.image}
                    alt={bridalFlower.name}
                    className="flowerLeafImages"
                  />
                )}
              </div>

              {bridalFlower.name
                .replace("-", " ")
                .replace(/\b\w/g, (l) => l.toUpperCase())}
            </label>
          ))}
        </div>
      </div>

      {/* Bridal Jewelry Set */}
      <div className="form-group">
        <label className="jacketLabel">Bridal Jewelry Set</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {LADIES_JEWELRY.map((jewelry) => (
            <label
              key={`bride-jewelry-${jewelry.name}`}
              className={`jacketOption ${
                formData.bridalAttireCustomization.bride?.jewelrySet?.[0]?.type === jewelry.name
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="brideJewelry"
                value={jewelry.name}
                checked={
                  formData.bridalAttireCustomization.bride?.jewelrySet?.[0]?.type === jewelry.name
                }
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      bride: {
                        ...prev.bridalAttireCustomization.bride,
                        jewelrySet: [{ type: jewelry.name }],
                      },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img src={jewelry.image} alt={jewelry.name} className="flowerLeafImages" />
              </span>
              <span className="text-sm mt-1">
                {jewelry.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>

        <input type="file"
  name="brideInspoImages"
  multiple
  accept="image/*"
  onChange={(e) => {
    const files = Array.from(e.target.files); // convert FileList to Array
    setFormData((prev) => ({
      ...prev,
      bridalAttireCustomization: {
        ...prev.bridalAttireCustomization,
        bride: {
          ...prev.bridalAttireCustomization.bride,
          InspoImages: files, // save files here
        },
      },
    }));
  }}
/>



    </div>

    {/* Bridesmaids Section */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Bridesmaids</h3>

      <select
        name="bridalAttireCustomization.bridesmaids.dressOption"
        value={formData.bridalAttireCustomization.bridesmaids?.dressOption || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Dress Option</option>
        <option value="shop_with_us">Shop With Us</option>
        <option value="rent_from_us">Rent From Us</option>
      </select>

      {/* Bridesmaid Makeup */}
    <label className="makeupWithUs">
      <input
        type="checkbox"
        name="bridalAttireCustomization.bridesmaids.makeupWithUs"
        checked={formData.bridalAttireCustomization.bridesmaids?.makeupWithUs || false}
        onChange={(e) => {
          const checked = e.target.checked;
          setFormData((prev) => ({
            ...prev,
            bridalAttireCustomization: {
              ...prev.bridalAttireCustomization,
              bridesmaids: { 
                ...prev.bridalAttireCustomization.bridesmaids, 
                makeupWithUs: checked 
              },
            }
          }));
        }}
      />
      <span>Bridesmaid Makeup with us</span>
    </label>

      <select
        name="bridalAttireCustomization.bridesmaids.bouquet.bouquetType"
        value={formData.bridalAttireCustomization.bridesmaids?.bouquet?.bouquetType || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Bouquet Type</option>
        <option value="fresh">Fresh</option>
        <option value="artificial">Artificial</option>
        <option value="mix">Mix</option>
      </select>
      
        {/* Bridesmaid Bouquet Shape */}
        <div className="form-group">
          <label className="jacketLabel">Bridesmaid Bouquet Shape</label>
          <div className="checkboxContainer flex flex-wrap gap-2">
            {BOUQUET_SHAPE.map((shape) => (
              <label key={`bridesmaid-bouquet-${shape.name}`} className="jacketOption">
                <input
                  type="radio"
                  name="bridesmaidBouquetShape"
                  value={shape.name}
                  checked={
                    formData.bridalAttireCustomization.bridesmaid?.bouquet?.shape ===
                    shape.name
                  }
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      bridalAttireCustomization: {
                        ...prev.bridalAttireCustomization,
                        bridesmaid: {
                          ...prev.bridalAttireCustomization.bridesmaid,
                          bouquet: {
                            ...prev.bridalAttireCustomization.bridesmaid?.bouquet,
                            shape: shape.name,
                          },
                        },
                      },
                    }))
                  }
                />
                <span className="jacketImageWrapper">
                  <img
                    src={shape.image}
                    alt={shape.name}
                    className="flowerLeafImages"
                  />
                </span>
                <span className="text-sm mt-1">
                  {shape.name
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (l) => l.toUpperCase())}
                </span>
              </label>
            ))}
          </div>
        </div>


        {/* Bridesmaids - Color Palette */}
        <div className="form-group">
          <label>Bridesmaids Bouquet Color Palette</label>
          <div className="checkboxContainer">
            {COLOR_PALETTE.map((bridesmaidsColor) => (
              <label key={`bridesmaids-color-${bridesmaidsColor}`} className="colorCheckboxLabel">
                <input
                  type="checkbox"
                  value={bridesmaidsColor}
                  checked={formData.bridalAttireCustomization.bridesmaids?.bouquet?.colorPalette?.includes(bridesmaidsColor)}
                  onChange={() => {
                    const updated = formData.bridalAttireCustomization.bridesmaids?.bouquet?.colorPalette?.includes(bridesmaidsColor)
                      ? formData.bridalAttireCustomization.bridesmaids?.bouquet?.colorPalette.filter((c) => c !== bridesmaidsColor)
                      : [...(formData.bridalAttireCustomization.bridesmaids?.bouquet?.colorPalette || []), bridesmaidsColor];

                    setFormData((prev) => ({
                      ...prev,
                      bridalAttireCustomization: {
                        ...prev.bridalAttireCustomization,
                        bridesmaids: {
                          ...prev.bridalAttireCustomization.bridesmaids,
                          bouquet: {
                            ...prev.bridalAttireCustomization.bridesmaids?.bouquet,
                            colorPalette: updated,
                          },
                        },
                      },
                    }));
                  }}
                />
                <div className={`subContainer1 ${bridesmaidsColor.replace("-", "")}Box`}></div>
                {bridesmaidsColor.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </label>
            ))}
          </div>
        </div>

        {/* Bridesmaids - Flower Types */}
        <div className="form-group">
          <label>Bridesmaids Flower Types</label>
          <div className="checkboxContainer">
            {FLOWER_TYPES.map((bridesmaidFlower) => (
              <label
                key={`bridesmaid-bouquet-${bridesmaidFlower.name}`}
                className="colorCheckboxLabel"
              >
                <input
                  type="checkbox"
                  value={bridesmaidFlower.name}
                  checked={formData.bridalAttireCustomization.bridesmaids?.bouquet?.flowers?.includes(
                    bridesmaidFlower.name
                  )}
                  onChange={() => {
                    const updated =
                      formData.bridalAttireCustomization.bridesmaids?.bouquet?.flowers?.includes(
                        bridesmaidFlower.name
                      )
                        ? formData.bridalAttireCustomization.bridesmaids?.bouquet?.flowers.filter(
                            (f) => f !== bridesmaidFlower.name
                          )
                        : [
                            ...(formData.bridalAttireCustomization.bridesmaids?.bouquet?.flowers ||
                              []),
                            bridesmaidFlower.name,
                          ];
                    setFormData((prev) => ({
                      ...prev,
                      bridalAttireCustomization: {
                        ...prev.bridalAttireCustomization,
                        bridesmaids: {
                          ...prev.bridalAttireCustomization.bridesmaids,
                          bouquet: {
                            ...prev.bridalAttireCustomization.bridesmaids?.bouquet,
                            flowers: updated,
                          },
                        },
                      },
                    }));
                  }}
                />

                {/* Preview image */}
                <div className="subContainer2">
                  {bridesmaidFlower.image && (
                    <img
                      src={bridesmaidFlower.image}
                      alt={bridesmaidFlower.name}
                      className="flowerLeafImages"
                    />
                  )}
                </div>

                {bridesmaidFlower.name
                  .replace("-", " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase())}
              </label>
            ))}
          </div>
        </div>


        {/* Bridesmaid Jewelry Set */}
        <div className="form-group">
          <label className="jacketLabel">Bridesmaid Jewelry Set</label>
          <div className="checkboxContainer flex flex-wrap gap-2">
            {LADIES_JEWELRY.filter(
              (jewelry) =>
                ![
                  "pearl-silver",
                  "pearl-dullgold",
                  "pearl-brightgold",
                  "white-silver",
                  "white-dullgold",
                  "white-brightgold",
                  "magenta-silver",
                  "magenta-dullgold",
                  "magenta-brightgold",
                  "rheinstone-bridalbasic",
                  "rheinstone-bridalstandard",
                  "rheinstone-bridalpremium",
                ].includes(jewelry.name)
            ).map((jewelry) => (
              <label
                key={`bridesmaid-jewelry-${jewelry.name}`}
                className={`jacketOption ${
                  formData.bridalAttireCustomization.bridesmaids?.jewelrySet?.[0]?.type ===
                  jewelry.name
                    ? "selected"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="bridesmaidJewelry"
                  value={jewelry.name}
                  checked={
                    formData.bridalAttireCustomization.bridesmaids?.jewelrySet?.[0]?.type ===
                    jewelry.name
                  }
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      bridalAttireCustomization: {
                        ...prev.bridalAttireCustomization,
                        bridesmaids: {
                          ...prev.bridalAttireCustomization.bridesmaids,
                          jewelrySet: [{ type: jewelry.name }],
                        },
                      },
                    }))
                  }
                />
                <span className="jacketImageWrapper">
                  <img
                    src={jewelry.image}
                    alt={jewelry.name}
                    className="flowerLeafImages"
                  />
                </span>
                <span className="text-sm mt-1">
                  {jewelry.name
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (l) => l.toUpperCase())}
                </span>
              </label>
            ))}
          </div>
        </div>

      <input
      type="file"
      name="bridesmaidInspoImages"
      multiple
      accept="image/*"
      onChange={(e) => {
        const files = Array.from(e.target.files);
        setFormData((prev) => ({
          ...prev,
          bridalAttireCustomization: {
            ...prev.bridalAttireCustomization,
            bridesmaids: {
              ...prev.bridalAttireCustomization.bridesmaids,
              InspoImages: files,
            },
          },
        }));
      }}
    />



    </div>

    {/* Flower Girls Section */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Flower Girls</h3>

      <select
        name="bridalAttireCustomization.flowerGirls.dressOption"
        value={formData.bridalAttireCustomization.flowerGirls?.dressOption || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Dress Option</option>
        <option value="shop_with_us">Shop With Us</option>
        <option value="rent_from_us">Rent From Us</option>
      </select>

      {/* Flower Girl Makeup */}
      <label className="makeupWithUs">
        <input
          type="checkbox"
          name="bridalAttireCustomization.flowerGirls.makeupWithUs"
          checked={formData.bridalAttireCustomization.flowerGirls?.makeupWithUs || false}
          onChange={(e) => {
            const checked = e.target.checked;
            setFormData((prev) => ({
              ...prev,
              bridalAttireCustomization: {
                ...prev.bridalAttireCustomization,
                flowerGirls: { 
                  ...prev.bridalAttireCustomization.flowerGirls, 
                  makeupWithUs: checked 
                },
              }
            }));
          }}
        />
        <span>Flower Girl Makeup with us</span>
      </label>

      <select
        name="bridalAttireCustomization.flowerGirls.bouquet.bouquetType"
        value={formData.bridalAttireCustomization.flowerGirls?.bouquet?.bouquetType || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Bouquet Type</option>
        <option value="fresh">Fresh</option>
        <option value="artificial">Artificial</option>
        <option value="mix">Mix</option>
      </select>

      {/* Flower Girl Bouquet Shape */}
      <div className="form-group">
        <label className="jacketLabel">Flower Girl Bouquet Shape</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {BOUQUET_SHAPE.map((shape) => (
            <label key={`flowergirl-bouquet-${shape.name}`} className="jacketOption">
              <input
                type="radio"
                name="flowerGirlBouquetShape"
                value={shape.name}
                checked={
                  formData.bridalAttireCustomization.flowerGirl?.bouquet?.shape ===
                  shape.name
                }
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      flowerGirl: {
                        ...prev.bridalAttireCustomization.flowerGirl,
                        bouquet: {
                          ...prev.bridalAttireCustomization.flowerGirl?.bouquet,
                          shape: shape.name,
                        },
                      },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img
                  src={shape.image}
                  alt={shape.name}
                  className="flowerLeafImages"
                />
              </span>
              <span className="text-sm mt-1">
                {shape.name
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>


      {/* Flower Girls - Color Palette */}
      <div className="form-group">
        <label>Flower Girls Bouquet Color Palette</label>
        <div className="checkboxContainer">
          {COLOR_PALETTE.map((fgColor) => (
            <label key={`flowergirls-color-${fgColor}`} className="colorCheckboxLabel">
              <input
                type="checkbox"
                value={fgColor}
                checked={formData.bridalAttireCustomization.flowerGirls?.bouquet?.colorPalette?.includes(fgColor)}
                onChange={() => {
                  const updated = formData.bridalAttireCustomization.flowerGirls?.bouquet?.colorPalette?.includes(fgColor)
                    ? formData.bridalAttireCustomization.flowerGirls?.bouquet?.colorPalette.filter((c) => c !== fgColor)
                    : [...(formData.bridalAttireCustomization.flowerGirls?.bouquet?.colorPalette || []), fgColor];

                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      flowerGirls: {
                        ...prev.bridalAttireCustomization.flowerGirls,
                        bouquet: {
                          ...prev.bridalAttireCustomization.flowerGirls?.bouquet,
                          colorPalette: updated,
                        },
                      },
                    },
                  }));
                }}
              />
              <div className={`subContainer1 ${fgColor.replace("-", "")}Box`}></div>
              {fgColor.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </label>
          ))}
        </div>
      </div>


      {/* Flower Girls - Flower Types */}
      <div className="form-group">
        <label>Flower Girls Flower Types</label>
        <div className="checkboxContainer">
          {FLOWER_TYPES.map((flowerGirlFlower) => (
            <label
              key={`flowergirl-bouquet-${flowerGirlFlower.name}`}
              className="colorCheckboxLabel"
            >
              <input
                type="checkbox"
                value={flowerGirlFlower.name}
                checked={formData.bridalAttireCustomization.flowerGirls?.bouquet?.flowers?.includes(
                  flowerGirlFlower.name
                )}
                onChange={() => {
                  const updated =
                    formData.bridalAttireCustomization.flowerGirls?.bouquet?.flowers?.includes(
                      flowerGirlFlower.name
                    )
                      ? formData.bridalAttireCustomization.flowerGirls?.bouquet?.flowers.filter(
                          (f) => f !== flowerGirlFlower.name
                        )
                      : [
                          ...(formData.bridalAttireCustomization.flowerGirls?.bouquet?.flowers ||
                            []),
                          flowerGirlFlower.name,
                        ];
                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      flowerGirls: {
                        ...prev.bridalAttireCustomization.flowerGirls,
                        bouquet: {
                          ...prev.bridalAttireCustomization.flowerGirls?.bouquet,
                          flowers: updated,
                        },
                      },
                    },
                  }));
                }}
              />

              {/* Preview image */}
              <div className="subContainer2">
                {flowerGirlFlower.image && (
                  <img
                    src={flowerGirlFlower.image}
                    alt={flowerGirlFlower.name}
                    className="flowerLeafImages"
                  />
                )}
              </div>

              {flowerGirlFlower.name
                .replace("-", " ")
                .replace(/\b\w/g, (l) => l.toUpperCase())}
            </label>
          ))}
        </div>
      </div>


      {/* Flower Girl Jewelry Set */}
      <div className="form-group">
        <label className="jacketLabel">Flower Girl Jewelry Set</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {LADIES_JEWELRY.filter(
            (jewelry) =>
              ![
                "pearl-silver",
                "pearl-dullgold",
                "pearl-brightgold",
                "white-silver",
                "white-dullgold",
                "white-brightgold",
                "magenta-silver",
                "magenta-dullgold",
                "magenta-brightgold",
                "rheinstone-bridalbasic",
                "rheinstone-bridalstandard",
                "rheinstone-bridalpremium",
              ].includes(jewelry.name)
          ).map((jewelry) => (
            <label
              key={`flowergirl-jewelry-${jewelry.name}`}
              className={`jacketOption ${
                formData.bridalAttireCustomization.flowerGirls?.jewelrySet?.[0]?.type ===
                jewelry.name
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="flowerGirlJewelry"
                value={jewelry.name}
                checked={
                  formData.bridalAttireCustomization.flowerGirls?.jewelrySet?.[0]?.type ===
                  jewelry.name
                }
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      flowerGirls: {
                        ...prev.bridalAttireCustomization.flowerGirls,
                        jewelrySet: [{ type: jewelry.name }],
                      },
                    },
                  }))
                }
              />
              <span className="jacketImageWrapper">
                <img
                  src={jewelry.image}
                  alt={jewelry.name}
                  className="flowerLeafImages"
                />
              </span>
              <span className="text-sm mt-1">
                {jewelry.name
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>



      <input
        type="file"
        name="flowerGirlInspoImages"
        multiple
        accept="image/*"
        onChange={(e) => {
          const files = Array.from(e.target.files);
          setFormData((prev) => ({
            ...prev,
            bridalAttireCustomization: {
              ...prev.bridalAttireCustomization,
              flowerGirls: {
                ...prev.bridalAttireCustomization.flowerGirls,
                InspoImages: files,
              },
            },
          }));
        }}
      />
    </div>

    
  </div>
)}


{/* Photography / Videography */}
{section === "photoVideoCustomization" && (
  <div className="space-y-8">

    {/* Album Details */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Album Details</h3>

      <input
        type="number"
        name="photoVideoCustomization.albumDetails.pageCount"
        placeholder="Page Count"
        value={formData.photoVideoCustomization.albumDetails?.pageCount || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      />

     <img src={AlbumPrintingSizes} alt="Album Printing Sizes" className="sizeGuide" />
      <br/>

      <select
        name="photoVideoCustomization.albumDetails.albumSize"
        value={formData.photoVideoCustomization.albumDetails?.albumSize || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Album Size</option>
        <option value="10x10">10x10</option>
        <option value="12x12">12x12</option>
        <option value="12x18">12x18</option>
        <option value="10x15">10x15</option>
      </select>


    {/* Album Box Type */}
    <div className="form-group">
      <label className="jacketLabel">Album Box Type</label>
      <div className="checkboxContainer flex flex-wrap gap-2">
        {BOX_TYPE.map((box) => (
          <label key={`album-box-${box.name}`} className="jacketOption">
            <input
            type="radio"
            name="photoVideoCustomization.albumDetails.boxType"
            value={box.name}
            checked={formData.photoVideoCustomization?.albumDetails?.boxType === box.name}
            onChange={() =>
              setFormData((prev) => ({
                ...prev,
                photoVideoCustomization: {
                  ...prev.photoVideoCustomization,
                  albumDetails: {
                    ...prev.photoVideoCustomization?.albumDetails,
                    boxType: box.name,
                  },
                },
              }))
            }
          />


            {/* Image wrapper */}
            <span className="jacketImageWrapper">
              <img
                src={box.image}
                alt={box.name}
                className="flowerLeafImages"
              />
            </span>

            {/* Display name */}
            <span className="text-sm mt-1">
              {box.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
          </label>
        ))}
      </div>
    </div>

      <select
        name="photoVideoCustomization.albumDetails.pageType"
        value={formData.photoVideoCustomization.albumDetails?.pageType || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Page Type</option>
        <option value="matte">Matte</option>
        <option value="glossy">Glossy</option>
        <option value="silk">Silk</option>
        <option value="metallic">Metallic</option>
        <option value="textured">Textured</option>
      </select>

      {/* Cover Type */}
      <div className="form-group">
        <label className="jacketLabel">Cover Type</label>
        <div className="checkboxContainer flex flex-wrap gap-2">
          {COVER_TYPE.map((cover) => (
            <label key={`cover-type-${cover.name}`} className="jacketOption">
              <input
                type="radio"
                name="photoVideoCustomization.albumDetails.coverMaterial"
                value={cover.name}
                checked={
                  formData.photoVideoCustomization?.albumDetails?.coverMaterial === cover.name
                }
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    photoVideoCustomization: {
                      ...prev.photoVideoCustomization,
                      albumDetails: {
                        ...prev.photoVideoCustomization?.albumDetails,
                        coverMaterial: cover.name,
                      },
                    },
                  }))
                }
              />


              {/* Image wrapper */}
              <span className="jacketImageWrapper">
                <img
                  src={cover.image}
                  alt={cover.name}
                  className="flowerLeafImages"
                />
              </span>

              {/* Display name */}
              <span className="text-sm mt-1">
                {cover.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>


    </div>

    {/* Photo Shoot */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Photo Shoot</h3>

    {/* Partner Locations */}
    <div className="form-group">
      <label className="jacketLabel">Partner Locations</label>
      <div className="checkboxContainer flex flex-wrap gap-2">
        {PARTNER_LOCATIONS.map((location) => (
          <label key={`partner-location-${location.name}`} className="jacketOption">
            <input
              type="radio"
              name="photoVideoCustomization.photoShoot.usePartnerLocations"
              value={location.name}
              checked={
                formData.photoVideoCustomization?.photoShoot?.usePartnerLocations ===
                location.name
              }
              onChange={() =>
                setFormData((prev) => ({
                  ...prev,
                  photoVideoCustomization: {
                    ...prev.photoVideoCustomization,
                    photoShoot: {
                      ...prev.photoVideoCustomization?.photoShoot,
                      usePartnerLocations: location.name,
                    },
                  },
                }))
              }
            />


            {/* Image wrapper */}
            <span className="jacketImageWrapper">
              <img
                src={location.image}
                alt={location.name}
                className="flowerLeafImages"
              />
            </span>

            {/* Display name */}
            <span className="text-sm mt-1">
              {location.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
          </label>
        ))}
      </div>
    </div>

      <input
        type="text"
        name="photoVideoCustomization.photoShoot.customLocations"
        placeholder="Custom Location"
        value={formData.photoVideoCustomization.photoShoot?.customLocations || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      />

      <select
        name="photoVideoCustomization.photoShoot.specialShots"
        value={formData.photoVideoCustomization.photoShoot?.specialShots || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Special Shot</option>
        <option value="family-formal">Family Formal</option>
        <option value="bride-prep">Bride Prep</option>
        <option value="groom-prep">Groom Prep</option>
        <option value="first-look">First Look</option>
        <option value="candid-only">Candid Only</option>
      </select>
    </div>

    {/* Video Details */}
    <div className="space-y-4 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Video</h3>

      <select
        name="photoVideoCustomization.video.videoLength"
        value={formData.photoVideoCustomization.video?.videoLength || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Video Length</option>
        <option value="short">Short (15-20 min)</option>
        <option value="medium">Medium (30-45 min)</option>
        <option value="full">Full Coverage</option>
      </select>

      <select
        name="photoVideoCustomization.video.videoStyle"
        value={formData.photoVideoCustomization.video?.videoStyle || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Video Style</option>
        <option value="cinematic">Cinematic</option>
        <option value="traditional">Traditional</option>
        <option value="documentary">Documentary</option>
        <option value="highlight-reel">Highlight Reel</option>
      </select>

      <select
        name="photoVideoCustomization.video.videoAddOns"
        value={formData.photoVideoCustomization.video?.videoAddOns || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Video Add-Ons</option>
        <option value="drone-footage">Drone Footage</option>
        <option value="teaser">Teaser</option>
        <option value="raw-footage">Raw Footage</option>
        <option value="love-story-interview">Love Story Interview</option>
        <option value="same-day-edit">Same Day Edit</option>
      </select>

      <select
        name="photoVideoCustomization.video.videoFormat"
        value={formData.photoVideoCustomization.video?.videoFormat || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Video Format</option>
        <option value="USB">USB</option>
        <option value="online-link">Online Link</option>
        <option value="DVD">DVD</option>
        <option value="Blu-ray">Blu-ray</option>
      </select>

{/* Video Box */}
<div className="form-group">
  <label className="jacketLabel">Video Box</label>
  <div className="checkboxContainer flex flex-wrap gap-2">
    {VIDEO_BOX.map((videoBox) => (
      <label key={`video-box-${videoBox.name}`} className="jacketOption">
        <input
          type="radio"
          name="photoVideoCustomization.video.videoBox"
          value={videoBox.name}
          checked={formData.photoVideoCustomization.video?.videoBox === videoBox.name}
          onChange={() =>
            setFormData((prev) => ({
              ...prev,
              photoVideoCustomization: {
                ...prev.photoVideoCustomization,
                video: {
                  ...prev.photoVideoCustomization.video,
                  videoBox: videoBox.name,
                },
              },
            }))
          }
        />

        {/* Image wrapper */}
        <span className="jacketImageWrapper">
          <img
            src={videoBox.image} // expects image path in VIDEO_BOX objects
            alt={videoBox.name}
            className="flowerLeafImages"
          />
        </span>

        {/* Display name */}
        <span className="text-sm mt-1">
          {videoBox.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
        </span>
      </label>
    ))}
  </div>
</div>




      <select
        name="photoVideoCustomization.video.videoResolution"
        value={formData.photoVideoCustomization.video?.videoResolution || ""}
        onChange={handleChange}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Video Resolution</option>
        <option value="hd-1080p">HD 1080p</option>
        <option value="ultra-hd-4k">Ultra HD 4K</option>
        <option value="8k-ultra">8K Ultra</option>
      </select>
    </div>
  </div>
)}




          
        </div>
      )}

          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(2)} className="px-4 py-2 rounded-lg border">Back</button>
            <button onClick={() => setStep(4)} className="px-4 py-2 rounded-lg bg-blue-500 text-white">Next</button>
          </div>
        </div>
      )}

      {/* Step 4: Review & Submit Table */}
      {step === 4 && (
        <div className="formContainer">
          <h2 className="text-xl font-bold mb-4">Review & Submit</h2>
          <table className="reviewTable">
            <thead>
              <tr>
                <th className="border px-4 py-2">Field</th>
                <th className="border px-4 py-2">Value</th>
              </tr>
            </thead>
            <tbody>
              {renderTableRows({ ...formData, section })}
            </tbody>
          </table>
          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(3)} className="px-4 py-2 rounded-lg border">Back</button>
            <button onClick={handleSubmit} className="px-4 py-2 rounded-lg bg-green-500 text-white">Submit</button>
          </div>
        </div>
      )}
      </div>

      
  
  <CustomerCustomizations/>
    </div>

  );
};

export default Customization;
