import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaHome,
  FaPalette,
  FaUtensils,
  FaMusic,
  FaUpload
} from "react-icons/fa";
import "../assets/css/MultiStepForm.css";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    hall: "",
    decor: "",
    catering: "",
    music: "",
    files: [],
    total: 0
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [bookings, setBookings] = useState([]);

  const pricing = {
    hall: {
      "Grand Ballroom": 2000,
      "Garden Venue": 1500,
      "Beach Pavilion": 1800
    },
    decor: {
      "Classic Roses": 500,
      "Modern Neon": 600,
      "Rustic Greens": 400
    },
    catering: {
      "Buffet": 1000,
      "5-Course Dinner": 1500,
      "Cocktail": 800
    },
    music: {
      DJ: 400,
      "Live Band": 700,
      "Classical Trio": 500
    }
  };

   const fetchBookings = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user._id) return;

    try {
      const res = await axios.get(`http://localhost:8070/api/booking/user/${user._id}`);
      setBookings(res.data);
    } catch (error) {
      console.error("Failed to fetch bookings", error);
    }
  };


  useEffect(() => {
    const saved = localStorage.getItem("eventPackage");
    if (saved) {
      console.log("Loaded saved package from local storage");
      setData(JSON.parse(saved));
    }
    fetchBookings(); 
  }, []);

  useEffect(() => {
    localStorage.setItem("eventPackage", JSON.stringify(data));
  }, [data]);

  const handleNext = () => {
    console.log(`Moving to step ${step + 1}`);
    setStep(prev => Math.min(prev + 1, 6));
  };

  const handleBack = () => {
    console.log(`Moving back to step ${step - 1}`);
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSelect = (type, option) => {
    const updated = {
      ...data,
      [type]: option,
      total: calculateTotal({ ...data, [type]: option })
    };
    setData(updated);
    console.log("Updated selection:", updated);
  };

  const calculateTotal = (d) => {
    return (
      (pricing.hall[d.hall] || 0) +
      (pricing.decor[d.decor] || 0) +
      (pricing.catering[d.catering] || 0) +
      (pricing.music[d.music] || 0)
    );
  };

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    setData(prev => ({ ...prev, files }));
    console.log("Selected files:", files);
  };

  const handleSubmit = async () => {
    console.log("Submitting data:", data);

    const user = JSON.parse(localStorage.getItem("user"));
if (!user || !user._id) {
  alert("User not logged in. Please log in again.");
  return;
}


    try {
      const response = await axios.post("http://localhost:8070/api/booking", {
        hall: data.hall,
        decor: data.decor,
        catering: data.catering,
        music: data.music,
        total: data.total,
        images: data.files.map(file => file.name),
          user: {
    _id: user._id,
    name: user.username
  }
      });

      console.log("Response from server:", response.data);
      setMessage("Booking submitted successfully!");
      setMessageType("success");
      localStorage.removeItem("eventPackage");
      setData({ hall: "", decor: "", catering: "", music: "", files: [], total: 0 });
      setStep(1);
    } catch (err) {
      console.error("Error submitting:", err);
      setMessage("Failed to submit: " + (err.response?.data?.message || err.message));
      setMessageType("error");
    }
  };

  const progress = (step - 1) * 20;

  return (
    <div className="multi-step-form container py-5">
      <h2 className="text-center mb-4">Build Your Event Package</h2>
      <div className="progress mb-4" style={{ height: "10px" }}>
        <div className="progress-bar bg-success" style={{ width: `${progress}%` }}></div>
      </div>

      {message && (
        <div
          className={`alert ${
            messageType === "success" ? "alert-success" : "alert-danger"
          } text-center mb-3`}
          role="alert"
        >
          {message}
        </div>
      )}

      {step === 1 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaHome className="me-2" />Choose Your Hall</h4>
          {Object.keys(pricing.hall).map(option => (
            <button
              key={option}
              className={`btn m-2 ${
                data.hall === option ? "btn-success" : "btn-outline-secondary"
              }`}
              onClick={() => handleSelect("hall", option)}
            >
              {option} (${pricing.hall[option]})
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaPalette className="me-2" />Select Decor</h4>
          {Object.keys(pricing.decor).map(option => (
            <button
              key={option}
              className={`btn m-2 ${
                data.decor === option ? "btn-success" : "btn-outline-secondary"
              }`}
              onClick={() => handleSelect("decor", option)}
            >
              {option} (${pricing.decor[option]})
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaUtensils className="me-2" />Choose Catering</h4>
          {Object.keys(pricing.catering).map(option => (
            <button
              key={option}
              className={`btn m-2 ${
                data.catering === option ? "btn-success" : "btn-outline-secondary"
              }`}
              onClick={() => handleSelect("catering", option)}
            >
              {option} (${pricing.catering[option]})
            </button>
          ))}
        </div>
      )}

      {step === 4 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaMusic className="me-2" />Pick Music</h4>
          {Object.keys(pricing.music).map(option => (
            <button
              key={option}
              className={`btn m-2 ${
                data.music === option ? "btn-success" : "btn-outline-secondary"
              }`}
              onClick={() => handleSelect("music", option)}
            >
              {option} (${pricing.music[option]})
            </button>
          ))}
        </div>
      )}

      {step === 5 && (
        <div className="card p-4 shadow rounded-4">
          <h4><FaUpload className="me-2" />Upload Inspiration Images</h4>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFiles}
            className="form-control mb-3"
          />
          <div className="d-flex flex-wrap gap-3">
            {data.files.map((file, i) => (
              <img
                key={i}
                src={URL.createObjectURL(file)}
                alt=""
                width="100"
                className="rounded shadow"
              />
            ))}
          </div>
        </div>
      )}

      {step === 6 && (
        <div className="card p-4 shadow rounded-4">
          <h4 className="mb-3">Summary of Your Package</h4>
          <ul className="list-unstyled">
            <li><strong>Hall:</strong> {data.hall}</li>
            <li><strong>Decor:</strong> {data.decor}</li>
            <li><strong>Catering:</strong> {data.catering}</li>
            <li><strong>Music:</strong> {data.music}</li>
            <li><strong>Images:</strong> {data.files.length} uploaded</li>
          </ul>
          <h5 className="mt-3 text-primary">Estimated Total: ${data.total}</h5>
          <button className="btn btn-success w-100 mt-3" onClick={handleSubmit}>
            Submit Booking
          </button>
        </div>
      )}

      <div className="mt-4 d-flex justify-content-between">
        {step > 1 && (
          <button className="btn btn-secondary" onClick={handleBack}>
            Back
          </button>
        )}
        {step < 6 && (
          <button className="btn btn-primary ms-auto" onClick={handleNext}>
            Next
          </button>
        )}
      </div>
       <div className="mt-5">
  <h3 className="section-title text-secondary">Your Previous Bookings</h3>
  {bookings.length === 0 && <p>No bookings found.</p>}
  {bookings.map((booking) => (
    <div key={booking._id} className="booking-card">
      <div className="booking-details">
        <p><strong>Hall</strong> {booking.hall}</p>
        <p><strong>Decor</strong> {booking.decor}</p>
        <p><strong>Catering</strong> {booking.catering}</p>
        <p><strong>Music</strong> {booking.music}</p>
        <p><strong>Total</strong> ${booking.total}</p>
      </div>

      <div className="booking-date">
        <p><strong>Submitted on</strong></p>
        <p className="text-muted fw-bold">{new Date(booking.createdAt).toLocaleString()}</p>
      </div>

      {booking.images.length > 0 && (
        <div className="booking-images">
          {booking.images.map((imgName, i) => (
            <div key={i} className="booking-img-placeholder" title={imgName}>
              {imgName}
            </div>
          ))}
        </div>
      )}
    </div>
  ))}
</div>

    </div>
  );
}
