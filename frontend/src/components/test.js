import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/CustomerCustomizations.css";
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

const CustomerCustomizations = () => {
  const [customizations, setCustomizations] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [formData, setFormData] = useState({});

  // Fetch customer requests
  const fetchRequests = async () => {
    try {
      const customerId = localStorage.getItem("customerId"); 
      const res = await axios.get(
        `http://localhost:8070/api/customization/customer/${customerId}`
      );
      const data = res.data.customizations || [];
      setCustomizations(Array.isArray(data) ? data : [data]);
    } catch (err) {
      console.error("Error fetching requests:", err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Open a request
  const handleViewClick = (request) => {
    setSelectedRequest(request);
    setFormData(request);
  };


// Nested state update (safe for checkboxes, files, dates)
const handleChange = (e) => {
  const { name, value, type, checked, files } = e.target;

  setFormData(prev => {
    const updated = { ...prev };

    const setValue = (obj, keys, val) => {
      let temp = obj;
      keys.forEach((k, i) => {
        if (i === keys.length - 1) {
          temp[k] = val;
        } else {
          if (!temp[k]) temp[k] = {};
          temp = temp[k];
        }
      });
    };

    if (name.includes(".")) {
      const keys = name.split(".");
      if (type === "checkbox") {
        const current = keys.reduce((acc, k, idx) => {
          if (idx === keys.length - 1) return acc[k] || [];
          if (!acc[k]) acc[k] = {};
          return acc[k];
        }, updated);

        const lastKey = keys[keys.length - 1];
        current[lastKey] = checked
          ? [...(current[lastKey] || []), value]
          : (current[lastKey] || []).filter(v => v !== value);
      } else if (type === "file") {
        setValue(updated, keys, Array.from(files));
      } else if (type === "date" || type === "datetime-local") {
        setValue(updated, keys, value ? value : null); // normalize empty to null
      } else {
        setValue(updated, keys, value);
      }
    } else {
      if (type === "checkbox") {
        updated[name] = checked;
      } else if (type === "file") {
        updated[name] = Array.from(files);
      } else if (type === "date" || type === "datetime-local") {
        updated[name] = value ? value : null; // normalize empty to null
      } else {
        updated[name] = value;
      }
    }

    return updated;
  });
};

const handleSave = async () => {
  if (!selectedRequest) return;

  try {
    // Prepare payload with safe date strings
    const payload = { ...formData };

    ["date", "startTime", "endTime"].forEach((field) => {
      if (payload[field]) {
        const d = new Date(payload[field]);
        payload[field] = isNaN(d.getTime()) ? null : d.toISOString();
      }
    });

    const res = await axios.put(
      `http://localhost:8070/api/customization/${selectedRequest._id}`,
      payload
    );

    const updated = res.data.updated || res.data.customization || res.data;

    setCustomizations((prev) =>
      prev.map((c) => (c._id === updated._id ? updated : c))
    );
    setSelectedRequest(null);
  } catch (err) {
    console.error("Error saving request:", err);
  }
};




  // Helper to render arrays nicely
  const renderArray = (arr) => (arr && arr.length ? arr.join(", ") : "-");

  return (
    <div className="mainDiv">
      <h2 className="text-2xl font-bold mb-6">My Customization Requests</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {customizations.map((c) => (
          <div key={c._id} className="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">{c.eventType}</h3>
            <p className="text-gray-600">Date: {new Date(c.date).toLocaleDateString()}</p>
            <p className="text-gray-600">Status: {c.status}</p>
            <button
              onClick={() => handleViewClick(c)}
              className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              View / Edit
            </button>
          </div>
        ))}
      </div>

      {/* View/Edit Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-11/12 max-w-5xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-semibold mb-4">Request Details</h3>

            {selectedRequest.status === "pending" ? (
              <p className="text-green-600 font-medium mb-2">
                You can edit this request before admin replies.
              </p>
            ) : (
              <p className="text-gray-600 font-medium mb-2">
                This request has been replied by admin. Fields are read-only.
              </p>
            )}



            {/* Customer Details */}
            {/* Customer Details */}
<>
  {/* Name */}
  <div className="mb-2">
    <label className="block font-medium">Name:</label>
    <input
      type="text"
      name="name" // important: must match the key in formData
      className="w-full border px-2 py-1 rounded"
      value={formData.name || ""}
      onChange={handleChange} // unified handleChange updates formData correctly
      disabled={selectedRequest.status !== "pending"}
    />
  </div>

  {/* Email */}
  <div className="mb-2">
    <label className="block font-medium">Email:</label>
    <input
      type="email"
      name="email"
      className="w-full border px-2 py-1 rounded"
      value={formData.email || ""}
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    />
  </div>

  {/* Phone */}
  <div className="mb-2">
    <label className="block font-medium">Phone:</label>
    <input
      type="text"
      name="phone"
      className="w-full border px-2 py-1 rounded"
      value={formData.phone || ""}
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    />
  </div>

  {/* Event Type */}
  <div className="mb-2">
    <label className="block font-medium">Event Type:</label>
    <select
      name="eventType"
      className="w-full border px-2 py-1 rounded"
      value={formData.eventType || ""}
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    >
      <option value="wedding">Wedding</option>
      <option value="engagement">Engagement</option>
      <option value="birthday">Birthday</option>
      <option value="corporate event">Corporate Event</option>
      <option value="other">Other</option>
    </select>
  </div>

  {/* Date */}
  <div className="mb-2">
    <label className="block font-medium">Date:</label>
    <input
      type="date"
      name="date"
      className="w-full border px-2 py-1 rounded"
      // convert to YYYY-MM-DD if it's a Date object
      value={
        formData.date
          ? new Date(formData.date).toISOString().split("T")[0]
          : ""
      }
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    />
  </div>

{/* Start Time */}
<div className="mb-2">
  <label className="block font-medium">Start Time:</label>
  <input
    type="time"
    name="startTime"
    className="w-full border px-2 py-1 rounded"
    value={
      formData.startTime
        ? (() => {
            const d = new Date(formData.startTime);
            return isNaN(d.getTime()) ? "" : d.toISOString().substr(11, 5);
          })()
        : ""
    }
    onChange={handleChange}
    disabled={selectedRequest.status !== "pending"}
  />
</div>

{/* End Time */}
<div className="mb-2">
  <label className="block font-medium">End Time:</label>
  <input
    type="time"
    name="endTime"
    className="w-full border px-2 py-1 rounded"
    value={
      formData.endTime
        ? (() => {
            const d = new Date(formData.endTime);
            return isNaN(d.getTime()) ? "" : d.toISOString().substr(11, 5);
          })()
        : ""
    }
    onChange={handleChange}
    disabled={selectedRequest.status !== "pending"}
  />
</div>

  {/* Venue */}
  <div className="mb-2">
    <label className="block font-medium">Venue:</label>
    <input
      type="text"
      name="venue"
      className="w-full border px-2 py-1 rounded"
      value={formData.venue || ""}
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    />
  </div>

  {/* Budget */}
  <div className="mb-2">
    <label className="block font-medium">Budget:</label>
    <input
      type="text"
      name="budget"
      className="w-full border px-2 py-1 rounded"
      value={formData.budget || ""}
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    />
  </div>

  {/* Theme */}
  <div className="mb-2">
    <label className="block font-medium">Theme:</label>
    <input
      type="text"
      name="theme"
      className="w-full border px-2 py-1 rounded"
      value={formData.theme || ""}
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    />
  </div>

  {/* Description */}
  <div className="mb-2">
    <label className="block font-medium">Description:</label>
    <textarea
      name="description"
      className="w-full border px-2 py-1 rounded"
      value={formData.description || ""}
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    />
  </div>

  {/* Urgency Level */}
  <div className="mb-2">
    <label className="block font-medium">Urgency Level:</label>
    <select
      name="urgencyLevel"
      className="w-full border px-2 py-1 rounded"
      value={formData.urgencyLevel || "normal"}
      onChange={handleChange}
      disabled={selectedRequest.status !== "pending"}
    >
      <option value="urgent">Urgent</option>
      <option value="normal">Normal</option>
      <option value="flexible">Flexible</option>
    </select>
  </div>
</>




            {/* Floral */}
            {formData.floralCustomization &&
              Object.keys(formData.floralCustomization).length > 0 && (
               <div className="space-y-4 border p-4 rounded-lg shadow">
          <h3 className="font-semibold">Floral Customization</h3>
          
          <input
            type="number"
            name="floralCustomization.guestTableCount"
            placeholder="Guest Table Count"
            value={formData.floralCustomization?.guestTableCount || ""}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />

          {/* Color Palette */}
          <div className="form-group">
            <label className="font-medium">Color Palette:</label>
            <div  className="checkboxContainer">
              {COLOR_PALETTE.map(color => (
                <label key={color} className="colorCheckboxLabel">
                  <input
                    type="checkbox"
                    value={color}
                    checked={formData.floralCustomization?.colorPalette?.includes(color)}
                    onChange={() => {
                      const current = formData.floralCustomization?.colorPalette || [];
                      const updated = current.includes(color)
                        ? current.filter(c => c !== color)
                        : [...current, color];
                      setFormData(prev => ({
                        ...prev,
                        floralCustomization: { ...prev.floralCustomization, colorPalette: updated },
                      }));
                    }}
                  />
                  <div className={`subContainer1 ${color.replace("-", "")}Box`}></div>
                  <span>{color.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}</span>
                </label>
              ))}
            </div>
          </div>

{/* Flower Types */}
<div className="form-group">
  <label className="font-medium">Flower Types:</label>
  <div className="checkboxContainer">
    {FLOWER_TYPES.map(flower => (
      <label key={flower.name} className="colorCheckboxLabel">
        <input
          type="checkbox"
          value={flower.name}
          checked={formData.floralCustomization?.flowerTypes?.includes(flower.name)}
          onChange={() => {
            const current = formData.floralCustomization?.flowerTypes || [];
            const updated = current.includes(flower.name)
              ? current.filter(f => f !== flower.name)
              : [...current, flower.name];
            setFormData(prev => ({
              ...prev,
              floralCustomization: { ...prev.floralCustomization, flowerTypes: updated },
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

        <span>{flower.name.charAt(0).toUpperCase() + flower.name.slice(1)}</span>
      </label>
    ))}
  </div>
</div>

{/* Leaf Types */}
<div className="form-group">
  <label className="font-medium">Leaf Types:</label>
  <div className="checkboxContainer">
    {LEAF_TYPES.map(leaf => (
      <label key={leaf.name} className="colorCheckboxLabel flex items-center space-x-1">
        <input
          type="checkbox"
          value={leaf.name}
          checked={formData.floralCustomization?.leafTypes?.includes(leaf.name)}
          onChange={() => {
            const current = formData.floralCustomization?.leafTypes || [];
            const updated = current.includes(leaf.name)
              ? current.filter(l => l !== leaf.name)
              : [...current, leaf.name];
            setFormData(prev => ({
              ...prev,
              floralCustomization: { ...prev.floralCustomization, leafTypes: updated },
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
        <span>{leaf.name.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}</span>
      </label>
    ))}
  </div>
</div>


          {/* Description */}
          <textarea
            name="floralCustomization.floralDesc"
            placeholder="Special Notes"
            value={formData.floralCustomization?.floralDesc || ""}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />

          {/* Images */}
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => {
              const files = Array.from(e.target.files).slice(0, 3);
              setFormData(prev => ({
                ...prev,
                floralCustomization: { ...prev.floralCustomization, flowerImages: files },
              }));
            }}
          />
        </div>
            )}

           {/* Men’s Attire Section */}
{formData.mensAttireCustomization &&
  Object.keys(formData.mensAttireCustomization).length > 0 && (
    <div className="space-y-8">

      {["grooms", "bestMan", "pageBoys"].map((role) => {
        const roleData = formData.mensAttireCustomization[role];
        if (!roleData) return null;

        const roleLabel =
          role === "grooms" ? "Groom" : role === "bestMan" ? "Best Man" : "Page Boys";

        return (
          <div key={role} className="space-y-4 border p-4 rounded-lg shadow">
            <h3 className="font-semibold">{roleLabel}</h3>

            {/* Existing Jacket Images */}
            {roleData.jacketImages?.length > 0 && (
              <div className="flex flex-wrap mt-1">
                {roleData.jacketImages.map((img, i) => (
                  <img
                    key={i}
                    src={typeof img === "string" ? img : URL.createObjectURL(img)}
                    alt="jacket"
                    className="w-24 h-24 m-1 object-cover border"
                  />
                ))}
              </div>
            )}

            {/* Jacket Images Upload */}
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  mensAttireCustomization: {
                    ...prev.mensAttireCustomization,
                    [role]: {
                      ...prev.mensAttireCustomization[role],
                      jacketImages: Array.from(e.target.files),
                    },
                  },
                }))
              }
            />

            {/* Jacket Color */}
            <div className="form-group">
              <label className="jacketLabel">{roleLabel} Jacket Color</label>
              <div className="checkboxContainer flex flex-wrap gap-2">
                {JACKET_COLOR.map((jacket) => (
                  <label
                    key={`${role}-${jacket.name}`}
                    className={`jacketOption ${
                      roleData.jacketColor?.[0] === jacket.name ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${role}JacketColor`}
                      value={jacket.name}
                      checked={roleData.jacketColor?.[0] === jacket.name}
                      onChange={() =>
                        setFormData((prev) => ({
                          ...prev,
                          mensAttireCustomization: {
                            ...prev.mensAttireCustomization,
                            [role]: {
                              ...prev.mensAttireCustomization[role],
                              jacketColor: [jacket.name],
                            },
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

            {/* Kaviniya Color */}
            <div className="form-group">
              <label className="jacketLabel">{roleLabel} Kaviniya Color</label>
              <div className="checkboxContainer flex flex-wrap gap-2">
                {KAVANIYA_COLOR.map((kavaniya) => (
                  <label
                    key={`${role}-kavaniya-${kavaniya.name}`}
                    className={`jacketOption ${
                      roleData.kaviniyaColor?.[0] === kavaniya.name ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${role}KaviniyaColor`}
                      value={kavaniya.name}
                      checked={roleData.kaviniyaColor?.[0] === kavaniya.name}
                      onChange={() =>
                        setFormData((prev) => ({
                          ...prev,
                          mensAttireCustomization: {
                            ...prev.mensAttireCustomization,
                            [role]: {
                              ...prev.mensAttireCustomization[role],
                              kaviniyaColor: [kavaniya.name],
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

            {/* Jewelry */}
            <div className="form-group">
              <label className="jacketLabel">{roleLabel} Jewelry</label>
              <div className="checkboxContainer flex flex-wrap gap-2">
                {MENS_JEWELRY.map((jewelry) => (
                  <label
                    key={`${role}-jewelry-${jewelry.name}`}
                    className={`jacketOption ${
                      roleData.jewelrySet?.[0] === jewelry.name ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${role}Jewelry`}
                      value={jewelry.name}
                      checked={roleData.jewelrySet?.[0] === jewelry.name}
                      onChange={() =>
                        setFormData((prev) => ({
                          ...prev,
                          mensAttireCustomization: {
                            ...prev.mensAttireCustomization,
                            [role]: {
                              ...prev.mensAttireCustomization[role],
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
        );
      })}
    </div>
)}




            {/* Bridal Attire */}
{/* Bridal Attire */}
{formData.bridalAttireCustomization &&
  Object.keys(formData.bridalAttireCustomization).length > 0 && (
    <div className="space-y-8 ">
     

      {["bride", "bridesmaids", "flowerGirls"].map((role) => {
        const roleData = formData.bridalAttireCustomization[role];
        if (!roleData || Object.keys(attire).length === 0) return null;

         const roleLabel =
          role === "bride" ? "Bride" : role === "bridesmaids" ? "Brides Maids" : "Flower Girls";

        return (
          <div key={role} className="space-y-4 border p-4 rounded-lg shadow">
            <h3 className="font-semibold capitalize">{roleLabel}</h3>

            {/* Existing Inspiration Images */}
            {roleData.InspoImages?.length > 0 && (
              <div className="flex flex-wrap mt-1">
                {roleData.InspoImages.map((img, i) => (
                  <img
                    key={i}
                    src={typeof img === "string" ? img : URL.createObjectURL(img)}
                    alt="inspo"
                    className="w-24 h-24 m-1 object-cover border"
                  />
                ))}
              </div>
            )}

            {/* Upload New Inspiration Images */}
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => {
                const files = Array.from(e.target.files);
                setFormData((prev) => ({
                  ...prev,
                  bridalAttireCustomization: {
                    ...prev.bridalAttireCustomization,
                    [role]: {
                      ...prev.bridalAttireCustomization[role],
                      InspoImages: files,
                    },
                  },
                }));
              }}
            />

            {/* Dress Option */}
            <select
              value={attire.dressOption || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  bridalAttireCustomization: {
                    ...prev.bridalAttireCustomization,
                    [role]: { ...attire, dressOption: e.target.value },
                  },
                }))
              }
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select Dress Option</option>
              <option value="shop_with_us">Shop With Us</option>
              <option value="rent_from_us">Rent From Us</option>
            </select>

            {/* Makeup With Us */}
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={attire.makeupWithUs || false}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    bridalAttireCustomization: {
                      ...prev.bridalAttireCustomization,
                      [role]: { ...attire, makeupWithUs: e.target.checked },
                    },
                  }))
                }
              />
              <span>Makeup With Us</span>
            </label>

            {/* Bouquet Type */}
            <select
              value={attire.bouquet?.bouquetType || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  bridalAttireCustomization: {
                    ...prev.bridalAttireCustomization,
                    [role]: {
                      ...attire,
                      bouquet: { ...attire.bouquet, bouquetType: e.target.value },
                    },
                  },
                }))
              }
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select Bouquet Type</option>
              <option value="fresh">Fresh</option>
              <option value="artificial">Artificial</option>
              <option value="mix">Mix</option>
            </select>

            {/* Bouquet Shape */}
            <select
              value={attire.bouquet?.shape || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  bridalAttireCustomization: {
                    ...prev.bridalAttireCustomization,
                    [role]: {
                      ...attire,
                      bouquet: { ...attire.bouquet, shape: e.target.value },
                    },
                  },
                }))
              }
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select Bouquet Shape</option>
              <option value="cascade">Cascade</option>
              <option value="oversized">Oversized</option>
              <option value="pageant">Pageant</option>
              <option value="round">Round</option>
              <option value="nosegay">Nosegay</option>
              <option value="pomander">Pomander</option>
              <option value="posy">Posy</option>
            </select>

            {/* Color Palette */}
            <div className="form-group">
              <label>Color Palette</label>
              <div className="checkboxContainer">
                {COLOR_PALETTE.map((color) => {
                  const colorName = String(color); // Ensure string
                  return (
                    <label key={colorName} className="colorCheckboxLabel">
                      <input
                        type="checkbox"
                        checked={attire.bouquet?.colorPalette?.includes(colorName)}
                        onChange={() => {
                          const updated = attire.bouquet?.colorPalette?.includes(colorName)
                            ? attire.bouquet.colorPalette.filter((c) => c !== colorName)
                            : [...(attire.bouquet?.colorPalette || []), colorName];
                          setFormData((prev) => ({
                            ...prev,
                            bridalAttireCustomization: {
                              ...prev.bridalAttireCustomization,
                              [role]: {
                                ...attire,
                                bouquet: { ...attire.bouquet, colorPalette: updated },
                              },
                            },
                          }));
                        }}
                      />
                      <div className={`subContainer1 ${colorName.replace("-", "")}Box`}></div>
                      {colorName.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Flowers */}
            <div className="form-group">
              <label>Flower Types</label>
              <div className="checkboxContainer">
                {FLOWER_TYPES.map((bridalFlower) => {
                  const flowerName = String(bridalFlower); // Ensure string
                  return (
                    <label key={flowerName} className="colorCheckboxLabel">
                      <input
                        type="checkbox"
                        checked={attire.bouquet?.flowers?.includes(flowerName)}
                        onChange={() => {
                          const updated = attire.bouquet?.flowers?.includes(flowerName)
                            ? attire.bouquet.flowers.filter((f) => f !== flowerName)
                            : [...(attire.bouquet?.flowers || []), flowerName];
                          setFormData((prev) => ({
                            ...prev,
                            bridalAttireCustomization: {
                              ...prev.bridalAttireCustomization,
                              [role]: {
                                ...attire,
                                bouquet: { ...attire.bouquet, flowers: updated },
                              },
                            },
                          }));
                        }}
                      />
                      {flowerName.charAt(0).toUpperCase() + flowerName.slice(1)}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Jewelry Set */}
            <select
              value={attire.jewelrySet?.[0]?.type || ""}
              onChange={(e) => {
                const val = e.target.value;
                setFormData((prev) => ({
                  ...prev,
                  bridalAttireCustomization: {
                    ...prev.bridalAttireCustomization,
                    [role]: { ...attire, jewelrySet: [{ type: val }] },
                  },
                }));
              }}
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select Jewelry</option>
              <option value="pearl-silver">Pearl Silver</option>
              <option value="gold-basic">Gold Basic</option>
              <option value="silver-standard">Silver Standard</option>
            </select>
          </div>
        );
      })}
    </div>
)}




            {/* Photography / Videography */}
{formData.photoVideoCustomization &&
  Object.keys(formData.photoVideoCustomization).length > 0 && (
    <div className="space-y-8 border p-4 rounded-lg shadow">
      <h3 className="font-semibold">Photography & Videography Customization</h3>

      {["albumDetails", "photoShoot", "video"].map((sectionKey) => {
        const sectionData = formData.photoVideoCustomization[sectionKey];
        if (!sectionData || Object.keys(sectionData).length === 0) return null;

        return (
          <div key={sectionKey} className="space-y-4 border p-4 rounded-lg shadow">
            <h4 className="font-semibold capitalize">{sectionKey.replace(/([A-Z])/g, " $1")}</h4>

            {/* Album Details */}
            {sectionKey === "albumDetails" && (
              <>
                <input
                  type="number"
                  value={sectionData.pageCount || ""}
                  placeholder="Page Count"
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.albumDetails.pageCount",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                />

                <select
                  value={sectionData.albumSize || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.albumDetails.albumSize",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Album Size</option>
                  <option value="10x10">10x10</option>
                  <option value="12x12">12x12</option>
                  <option value="12x18">12x18</option>
                  <option value="10x15">10x15</option>
                </select>

                <select
                  value={sectionData.boxType || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.albumDetails.boxType",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Box Type</option>
                  <option value="slipcase-box">Slipcase Box</option>
                  <option value="wooden-box">Wooden Box</option>
                  <option value="leather-box">Leather Box</option>
                  <option value="magnetic-box">Magnetic Box</option>
                  <option value="premium-gift-box">Premium Gift Box</option>
                </select>

                <select
                  value={sectionData.pageType || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.albumDetails.pageType",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Page Type</option>
                  <option value="matte">Matte</option>
                  <option value="glossy">Glossy</option>
                  <option value="silk">Silk</option>
                  <option value="metallic">Metallic</option>
                  <option value="textured">Textured</option>
                </select>

                <select
                  value={sectionData.coverMaterial || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.albumDetails.coverMaterial",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Cover Material</option>
                  <option value="leather">Leather</option>
                  <option value="linen">Linen</option>
                  <option value="acrylic">Acrylic</option>
                  <option value="wooden">Wooden</option>
                  <option value="glass">Glass</option>
                  <option value="metallic">Metallic</option>
                  <option value="printed-hardcover">Printed Hardcover</option>
                </select>

                {/* Optional: Album Inspiration Images */}
                {sectionData.InspoImages?.length > 0 && (
                  <div className="flex flex-wrap mt-1">
                    {sectionData.InspoImages.map((img, i) => (
                      <img
                        key={i}
                        src={typeof img === "string" ? img : URL.createObjectURL(img)}
                        alt="inspo"
                        className="w-24 h-24 m-1 object-cover border"
                      />
                    ))}
                  </div>
                )}
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.albumDetails.InspoImages",
                      Array.from(e.target.files)
                    )
                  }
                />
              </>
            )}

            {/* Photo Shoot */}
            {sectionKey === "photoShoot" && (
              <>
                <select
                  value={sectionData.usePartnerLocations || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.photoShoot.usePartnerLocations",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Partner Location</option>
                  <option value="viceroy-house">Viceroy House</option>
                  <option value="nivgud-banglow">Nivgud Banglow</option>
                  <option value="canoy-gardens">Canoy Gardens</option>
                  <option value="upper-eastbeach">Upper Eastbeach</option>
                  <option value="dulbang-waterfall">Dulbang Waterfall</option>
                </select>

                <input
                  type="text"
                  value={sectionData.customLocations || ""}
                  placeholder="Custom Location"
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.photoShoot.customLocations",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                />

                <select
                  value={sectionData.specialShots || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.photoShoot.specialShots",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Special Shot</option>
                  <option value="family-formal">Family Formal</option>
                  <option value="bride-prep">Bride Prep</option>
                  <option value="groom-prep">Groom Prep</option>
                  <option value="first-look">First Look</option>
                  <option value="candid-only">Candid Only</option>
                </select>
              </>
            )}

            {/* Video */}
            {sectionKey === "video" && (
              <>
                <select
                  value={sectionData.videoLength || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.video.videoLength",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Video Length</option>
                  <option value="short">Short (15-20 min)</option>
                  <option value="medium">Medium (30-45 min)</option>
                  <option value="full">Full Coverage</option>
                </select>

                <select
                  value={sectionData.videoStyle || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.video.videoStyle",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Video Style</option>
                  <option value="cinematic">Cinematic</option>
                  <option value="traditional">Traditional</option>
                  <option value="documentary">Documentary</option>
                  <option value="highlight-reel">Highlight Reel</option>
                </select>

                <select
                  value={sectionData.videoAddOns || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.video.videoAddOns",
                      e.target.value
                    )
                  }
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
                  value={sectionData.videoFormat || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.video.videoFormat",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Video Format</option>
                  <option value="USB">USB</option>
                  <option value="online-link">Online Link</option>
                  <option value="DVD">DVD</option>
                  <option value="Blu-ray">Blu-ray</option>
                </select>

                <select
                  value={sectionData.videoBox || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.video.videoBox",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Video Box</option>
                  <option value="dvd-case">DVD Case</option>
                  <option value="blu-ray-case">Blu-ray Case</option>
                  <option value="usb-wooden-box">USB Wooden Box</option>
                  <option value="usb-leather-box">USB Leather Box</option>
                  <option value="usb-premium-box">USB Premium Box</option>
                </select>

                <select
                  value={sectionData.videoResolution || ""}
                  onChange={(e) =>
                    handleChange(
                      "photoVideoCustomization.video.videoResolution",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Video Resolution</option>
                  <option value="hd-1080p">HD 1080p</option>
                  <option value="ultra-hd-4k">Ultra HD 4K</option>
                  <option value="8k-ultra">8K Ultra</option>
                </select>
              </>
            )}
          </div>
        );
      })}
    </div>
  )}



            {/* Admin Response */}
            {selectedRequest.response && selectedRequest.status === "responded" && (
              <div className="mt-4 border-t pt-4">
                <h4 className="font-semibold text-lg mb-2">Admin Response</h4>
                <p><strong>Description:</strong> {selectedRequest.response.description}</p>
                <p><strong>Alternative Options:</strong> {selectedRequest.response.alternativeOptions}</p>
                <p><strong>Quote:</strong> {selectedRequest.response.quote}</p>
              </div>
            )}

            <div className="mt-4 flex justify-end space-x-2">
              <button
                onClick={() => setSelectedRequest(null)}
                className="bg-gray-400 text-white px-4 py-1 rounded"
              >
                Close
              </button>
              {selectedRequest.status === "pending" && (
                <button
                  onClick={handleSave}
                  className="bg-green-500 text-white px-4 py-1 rounded"
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerCustomizations;
