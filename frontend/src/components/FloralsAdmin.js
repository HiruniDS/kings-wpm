import React from "react";
import { useEffect, useRef, useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../assets/css/FloralsMain.css";
import { Link } from "react-router-dom";
import AllFloralSpecialDetails from "./AllFloralSpecialDetails";
import AllFloralNormalDetails from "./AllFloralNormalDetails";


export default function FloralsMain() {
  const specialRef = useRef(null);
  const [isSpecialVisible, setIsSpecialVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsSpecialVisible(true);
            observer.disconnect(); // Only animate once
          }
        });
      },
      { threshold: 0.3 }
    );

    if (specialRef.current) {
      observer.observe(specialRef.current);
    }
  }, []);

  const [floralDecor, setfloralDecor] = useState({
    itemCode: "",
    name: "",
    type: "",
    price: "",
    manufactureCost: "",
    size: "",
    availability: false,
    createdAt: new Date()
  });
  const [imageFile, setImageFile] = useState(null); // ✅ state to store uploaded image file

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("itemCode", floralDecor.itemCode);
    formData.append("name", floralDecor.name);
    formData.append("type", floralDecor.type);
    formData.append("price", floralDecor.price);
    formData.append("manufactureCost", floralDecor.manufactureCost);
    formData.append("size", floralDecor.size);
    formData.append("availability", true);
    formData.append("createdAt", floralDecor.createdAt);

    if (imageFile) {
      formData.append("image", imageFile); // ✅ send image file
    }

    try {
      await axios.post("http://localhost:8070/api/floralDecor", formData);
      alert("Request submitted successfully");
      setfloralDecor({
        itemCode: "",
        name: "",
        type: "",
        price: "",
        manufactureCost: "",
        size: "",
        availability: false,
        createdAt: new Date()
      });
      setImageFile(null); // ✅ reset image file
      window.location.reload();
    } catch (err) {
      alert("Request failed: " + err.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setfloralDecor((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]); // ✅ capture selected file
  };

  return (
    <>
      <div className="floral-form-container">
        <form onSubmit={handleSubmit} className="floral-form" encType="multipart/form-data"> {/* ✅ include enctype */}
          <h2 className="form-heading">✨ Tell us your floral dream</h2>

          {/* Text fields */}
          {[{
            label: "Item Code", name: "itemCode", type: "text", placeholder: "Enter item code here"
          }, {
            label: "Name", name: "name", type: "text", placeholder: "Enter your name"
          }, {
            label: "Price", name: "price", type: "number", placeholder: "100000"
          }, {
            label: "Manufacture Cost", name: "manufactureCost", type: "number", placeholder: "100000"
          }, {
            label: "Size", name: "size", type: "text"
          }].map(({ label, name, type, placeholder }) => (
            <div key={name} className="form-group">
              <label>{label}</label>
              <input
                type={type}
                name={name}
                required
                placeholder={placeholder}
                value={floralDecor[name]}
                onChange={handleChange}
              />
            </div>
          ))}

          {/* Type dropdown */}
          <div className="form-group">
            <label>Type</label>
            <select name="type" value={floralDecor.type} onChange={handleChange} required>
              <option value="">-- Select a type --</option>
              <option value="entranceArch">Entrance Arch</option>
              <option value="nameBoard">Name Board</option>
              <option value="setteBack">Sette Back</option>
              <option value="sette">Sette</option>
              <option value="tableDecor">Table Decor</option>
              <option value="poruwa">Poruwa</option>
              <option value="dinningTable">Dinning Table</option>
              <option value="cakeTable">Cake Table</option>
              <option value="asherTable">Asher Table</option>
              <option value="champagneFountain">Champagne Fountain</option>
              <option value="milkFountain">Milk Fountain</option>
              <option value="oilLamp">Oil Lamp</option>
              <option value="carDecor">Car Decor</option>
            </select>
          </div>

          {/* ✅ Image file upload */}
          <div className="form-group">
            <label>Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          <button type="submit" className="submit-btn">Submit Request</button>
        </form>
      </div>
          <Link to="/floral-decor">
          <button className="view-decors-btn">VIEW ALL ADDED DECORS</button>
          </Link>

          <Link to="/add-past-floral-order">
          <button className="past-floral-order-btn">PAST FLORAL ORDERS</button>
          </Link>
      

    
      <AllFloralSpecialDetails />
      <AllFloralNormalDetails />
    </>
  );
}
