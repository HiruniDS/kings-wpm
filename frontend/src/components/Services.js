import React from "react";
import { FaCalendarAlt, FaBed, FaUtensils, FaComments } from "react-icons/fa";
import "../assets/css/Services.css"; 
import bookImg from "../assets/images/bookNow.jpg";
import hotelImg from "../assets/images/bookNow.jpg";
import floralsImg from "../assets/images/flowers2.jpg";
import groomsImg from "../assets/images/mensGroom.jpg";
import bridalImg from "../assets/images/bridal1.jpg";
import eventsImg from "../assets/images/event1.jpg";
import roomsImg from "../assets/images/rooms.jpg"; 

export default function Services() {
  return (
    <div className="booking-info container py-5">
      <h2 className="text-center mb-5 section-heading">
        Effortless Booking & Reservations
      </h2>

      <div className="row g-5 align-items-center">
      

      <div className="services-section container py-5">
       
        <div className="row g-4 justify-content-center">
          {[
            { title: "Florals", img: floralsImg, desc: "Custom floral arrangements for weddings, events, and decor." },
            { title: "Grooms", img: groomsImg, desc: "Elegant and stylish groom attire for your big day." },
            { title: "Bridal", img: bridalImg, desc: "Exclusive bridal wear and beauty packages." },
            { title: "Events", img: eventsImg, desc: "Full-service event planning and coordination." },
             { title: "Rooms", img: roomsImg, desc: "Full AC/Non A/C Rooms for a super comfortable day." }
          ].map((service, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="service-card shadow h-100 d-flex flex-column">
                <img src={service.img} alt={service.title} className="service-img" />
                <div className="service-body flex-grow-1 d-flex flex-column">
                  <h5>{service.title}</h5>
                  <p>{service.desc}</p>
                  <button className="btn btn-outline-primary mt-auto">Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

        <div className="col-md-6 text-center">
         
          <div className="mt-4">
            <a href="/custom-event" className="btn btn-gold btn-lg shadow-sm">
              Talk to Us & Book Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
