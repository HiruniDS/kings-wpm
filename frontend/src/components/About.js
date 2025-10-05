import React from "react";
import "../assets/css/About.css";
import { Link } from "react-router-dom";
import eventImg from "../assets/images/event1.jpg";

import hallImg from "../assets/images/hall1.jpg";
import bridalImg from "../assets/images/bridal1.jpg";
import musicImg from "../assets/images/music1.jpg";
import mensImg from "../assets/images/mensGroom.jpg";
export default function About() {
  return (
    
    <div className="about-page container py-5">
       
      <h1 className="mb-5 text-center border-bottom pb-3 fw-bold">About Us</h1>

      <div className="row gy-5 align-items-center">
        <div className="col-md-6">
          <img src={eventImg} alt="Event Planning" className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-6">
          <h2 className="section-title">Event Planning</h2>
          <p className="lead">From weddings to corporate events, our expert planners ensure your special day is flawless and stress-free, tailoring every detail to your vision.</p>
        </div>

       

        <div className="col-md-6">
          <img src={hallImg} alt="Hall Arrangement" className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-6">
          <h2 className="section-title">Hall Arrangement</h2>
          <p className="lead">Our sophisticated hall designs adapt to any theme, with customizable seating, lighting, and decor to create an unforgettable ambiance.</p>
        </div>

        <div className="col-md-6 order-md-2">
          <img src={bridalImg} alt="Bridal Dressing" className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-6 order-md-1">
          <h2 className="section-title">Bridal Dressing</h2>
          <p className="lead">Exclusive bridal dressing suites with personal stylists to ensure every bride looks and feels stunning on her special day.</p>
        </div>
         <div className="col-md-6 order-md-2">
          <img src={mensImg} alt="Bridal Dressing" className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-6 order-md-1">
          <h2 className="section-title">Mens Grooming</h2>
          <p className="lead">Exclusive mens suites with personal stylists to ensure every men looks and feels stunning on her special day.</p>
        </div>

        <div className="col-md-6">
          <img src={musicImg} alt="Music & Entertainment" className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-6">
          <h2 className="section-title">Music & Entertainment</h2>
          <p className="lead">Live bands, DJs, and tailored playlists to keep your guests dancing all night, ensuring your event is lively and memorable.</p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mt-5">
     
        <p className="text-center mb-4 fs-5 px-md-5">
          At Kings Regency, we believe every guest deserves more than just a stay — they deserve a memorable experience. 
          From elegant weddings to sophisticated corporate retreats, we blend luxury, comfort, and heartfelt hospitality to turn your special moments into lifelong memories.
        </p>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="p-4 shadow-sm rounded-4 h-100">
              <h5 className="fw-bold mb-3">Award-Winning Hospitality</h5>
              <p>Recognized for excellence in guest satisfaction, event planning, and culinary experiences.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 shadow-sm rounded-4 h-100">
              <h5 className="fw-bold mb-3">Elegant Venue Spaces</h5>
              <p>From grand ballrooms to panoramic terraces, we have spaces tailored for every occasion.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 shadow-sm rounded-4 h-100">
              <h5 className="fw-bold mb-3">Gourmet Dining</h5>
              <p>Menus crafted by our top chefs featuring local and international delicacies.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 shadow-sm rounded-4 h-100">
              <h5 className="fw-bold mb-3">Dedicated Team</h5>
              <p>Experienced planners and coordinators available 24/7 to bring your vision to life.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 shadow-sm rounded-4 h-100">
              <h5 className="fw-bold mb-3">Prime Location</h5>
              <p>Minutes from the city center & major transit hubs, with ample parking facilities.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 shadow-sm rounded-4 h-100">
              <h5 className="fw-bold mb-3">Flexible Packages</h5>
              <p>Customizable offers designed to fit your needs and budget, with exclusive seasonal deals.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Guest Comments */}
      <div className="mt-5">
        <h2 className="text-center fw-bold mb-4">What Our Guests Say</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="bg-light p-4 rounded-4 shadow-sm h-100">
              <p>“We couldn’t have picked a better place for our wedding. The staff treated us like family.”</p>
              <div className="fw-bold">— Jhon doe</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bg-light p-4 rounded-4 shadow-sm h-100">
              <p>“From decor to five-star meals, Kings Regency knows how to host unforgettable events.”</p>
              <div className="fw-bold">— Mr. Perera, Colombo</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bg-light p-4 rounded-4 shadow-sm h-100">
              <p>“Love how the entire staff goes out of their way to make you comfortable. Feels like home!”</p>
              <div className="fw-bold">— Maria Gomez</div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-5">
        <Link to="/gallery" className="btn btn-gold btn-lg">View Our Gallery</Link>
      </div>
    </div>
  );
}
