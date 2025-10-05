import React, { useState } from "react";
import axios from "axios";

const AddPastFloralOrder = () => {
  // Initial state for form fields
  const [formData, setFormData] = useState({
    name: "",
    eventType: "",
    date: "",
    venue: "",
    description: "",
    colorPalette: [],
    flowers: [],
  });

  const [image, setImage] = useState(null); // For storing image file

  // All available options
  const colorPaletteOptions = [
    "snow-white", "ivory-white", "pearl-white", "off-white", "cream-white",
    "baby-pink", "pastel-pink", "dusty-pink", "thistel", "hot-pink",
    "bright-red", "crimson", "coral-red", "rose-red", "maroon",
    "light-orange", "mid-orange", "dark-orange",
    "pastel-yellow", "bright-yellow",
    "sky-blue", "royal-blue", "navy-blue",
    "floss-green", "forest-green"
  ];

  const flowerOptions = ["roses", "lilies", "tulips"];

  // Handle simple text/date inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle checkbox changes for multiple selection
  const handleCheckboxChange = (e, key) => {
    const { value, checked } = e.target;

    setFormData(prev => {
      const updatedArray = checked
        ? [...prev[key], value]
        : prev[key].filter(item => item !== value);

      return {
        ...prev,
        [key]: updatedArray
      };
    });
  };

  // Handle image selection
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // Submit form data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      // Append fields to FormData
      for (const key in formData) {
        if (Array.isArray(formData[key])) {
          formData[key].forEach(val => data.append(key, val));
        } else {
          data.append(key, formData[key]);
        }
      }

      if (image) {
        data.append("image", image);
      }

      const res = await axios.post("http://localhost:8070/api/pastFloralOrders", data);

      alert("Order created successfully!");
      console.log(res.data);

      // Reset form
      setFormData({
        name: "",
        eventType: "",
        date: "",
        venue: "",
        description: "",
        colorPalette: [],
        flowers: []
      });
      setImage(null);

    } catch (error) {
      console.error("Error creating order:", error);
      alert("Failed to create order. Please check the server or your connection.");
    }
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      <h2>Create Past Floral Order</h2>

      {/* Name */}
      <input
        type="text"
        name="name"
        placeholder="Name"
        required
        value={formData.name}
        onChange={handleChange}
      />

      {/* Event Type */}
      <select
        name="eventType"
        required
        value={formData.eventType}
        onChange={handleChange}
      >
        <option value="">Select Event Type</option>
        <option value="wedding">Wedding</option>
        <option value="engagement">Engagement</option>
      </select>

      {/* Date */}
      <input
        type="date"
        name="date"
        required
        value={formData.date}
        onChange={handleChange}
      />

      {/* Venue */}
      <input
        type="text"
        name="venue"
        placeholder="Venue"
        required
        value={formData.venue}
        onChange={handleChange}
      />

      {/* Description */}
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      {/* Color Palette - Checkbox */}
      <label>Select Color Palette:</label>
      <div>
        {colorPaletteOptions.map((color) => (
          <label key={color} style={{ display: "block" }}>
            <input
              type="checkbox"
              value={color}
              checked={formData.colorPalette.includes(color)}
              onChange={(e) => handleCheckboxChange(e, "colorPalette")}
            />
            {color}
          </label>
        ))}
      </div>

      {/* Flowers - Checkbox */}
      <label>Select Flowers:</label>
      <div>
        {flowerOptions.map((flower) => (
          <label key={flower} style={{ display: "block" }}>
            <input
              type="checkbox"
              value={flower}
              checked={formData.flowers.includes(flower)}
              onChange={(e) => handleCheckboxChange(e, "flowers")}
            />
            {flower}
          </label>
        ))}
      </div>

      {/* Image Upload */}
      <label>Upload Image:</label>
      <input type="file" name="image" accept="image/*" onChange={handleImageChange} />

      {/* Submit */}
      <button type="submit">Submit</button>
    </form>
  );
};

export default AddPastFloralOrder;
