import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

import {
  FaBirthdayCake,
  FaRulerCombined,
  FaFlask,
  FaLeaf,
  FaClipboardList,
  FaMoneyBillWave
} from "react-icons/fa";
import "../assets/css/MultiStepForm.css";
import cakeImg from "../assets/images/cakeWall1.jpg";

export default function CakeDesignForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: "",
    size: "",
    flavour: "",
    toppings: "",
    type: "",
    occasion: "",
    ingredients: "",
    price: ""
  });
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const fetchOrders = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user._id) return;

    try {
      const res = await axios.get(`http://localhost:8070/api/cakeDesign/user/${user._id}`);
      setOrders(res.data);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleChange = (e) => {
    setData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleNext = () => {
    setStep(prev => Math.min(prev + 1, 6));
  };

  const handleBack = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user._id) {
      alert("User not logged in. Please log in again.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8070/api/cakeDesign", {
        ...data,
        price: parseFloat(data.price),
        user: {
          _id: user._id,
          name: user.username
        }
      });

      setMessage("Cake order submitted successfully!");
      setMessageType("success");
      setData({
        name: "",
        size: "",
        flavour: "",
        toppings: "",
        type: "",
        occasion: "",
        ingredients: "",
        price: ""
      });
      setStep(1);
      fetchOrders();
    } catch (err) {
      console.error("Error submitting cake order:", err);
      setMessage("Failed to submit order.");
      setMessageType("error");
    }
  };

  return (
     <div
      style={{
        backgroundImage: `url(${cakeImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh", // full height
        width: "100%",
        padding: "2rem"
      }}
    >
    <div className="multi-step-form container py-5">
      <h2 className="text-center mb-4">Design Your Custom Cake</h2>
      <div className="progress mb-4" style={{ height: "10px" }}>
        <div className="progress-bar bg-warning" style={{ width: `${(step - 1) * 20}%` }}></div>
      </div>

      {message && (
        <div className={`alert ${messageType === "success" ? "alert-success" : "alert-danger"} text-center`} role="alert">
          {message}
        </div>
      )}

      {step === 1 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaBirthdayCake className="me-2" />Cake Name & Type</h4>
          <input name="name" className="form-control my-2" placeholder="Cake Name" value={data.name} onChange={handleChange} />
          <input name="type" className="form-control my-2" placeholder="Cake Type (e.g., Fondant, Buttercream)" value={data.type} onChange={handleChange} />
        </div>
      )}

      {step === 2 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaRulerCombined className="me-2" />Size & Flavour</h4>
          <input name="size" className="form-control my-2" placeholder="Size (e.g., 1kg, 2kg)" value={data.size} onChange={handleChange} />
          <input name="flavour" className="form-control my-2" placeholder="Flavour (e.g., Chocolate, Vanilla)" value={data.flavour} onChange={handleChange} />
        </div>
      )}

      {step === 3 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaLeaf className="me-2" />Toppings & Occasion</h4>
          <input name="toppings" className="form-control my-2" placeholder="Toppings (e.g., Sprinkles, Nuts)" value={data.toppings} onChange={handleChange} />
          <input name="occasion" className="form-control my-2" placeholder="Occasion (e.g., Birthday, Wedding)" value={data.occasion} onChange={handleChange} />
        </div>
      )}

      {step === 4 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaFlask className="me-2" />Ingredients</h4>
          <textarea name="ingredients" className="form-control my-2" placeholder="List of ingredients" value={data.ingredients} onChange={handleChange} />
        </div>
      )}

      {step === 5 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaMoneyBillWave className="me-2" />Estimate Pricing</h4>
          <input name="price" className="form-control" type="number" placeholder="Enter price (LKR)" value={data.price} onChange={handleChange} />
        </div>
      )}

      {step === 6 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaClipboardList className="me-2" />Review Your Order</h4>
          <ul className="list-group">
            {Object.entries(data).map(([key, val]) => (
              <li key={key} className="list-group-item">
                <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {val}
              </li>
            ))}
          </ul>
          <button className="btn btn-success w-100 mt-3" onClick={handleSubmit}>
            Submit Cake Order
          </button>
        </div>
      )}

      <div className="d-flex justify-content-between mt-4">
        {step > 1 && <button className="btn btn-secondary" onClick={handleBack}>Back</button>}
        {step < 6 && <button className="btn btn-primary ms-auto" onClick={handleNext}>Next</button>}
      </div>

      <div className="mt-5">
        <h3 className="text-secondary fw-bold">Your Cake Orders</h3>
        {orders.length === 0 && <p>No orders yet.</p>}
        {orders.map((order) => (
          <div key={order._id} className="booking-card">
            <div className="booking-details">
              <p><strong>Name</strong> {order.name}</p>
              <p><strong>Flavour</strong> {order.flavour}</p>
              <p><strong>Size</strong> {order.size}</p>
              <p><strong>Occasion</strong> {order.occasion}</p>
              <p><strong>Estimate Price</strong> LKR {order.price}</p>
              <p className="text-muted"><strong>Created:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
       <button className="btn btn-primary btn-lg">
              <Link className="text-light" to="/cake-list">More cakes</Link>
            </button>
    </div></div>

  );
}
