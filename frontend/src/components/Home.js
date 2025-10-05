import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import CountUp from "react-countup";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import "../assets/css/Home.css";
import hotelImg from "../assets/images/hotel.jpg";
import eventImg from "../assets/images/eventHall.jpg";
import weddingImg from "../assets/images/wedding.jpg";
import amandaJohnImg from "../assets/images/test1.jpg";
import michaelImg from "../assets/images/test2.jpg";
import awardImg from "../assets/images/award.jpg";
import cuisineImg from "../assets/images/cuisine.jpg";
import poolImg from "../assets/images/pool.jpg";
import viewsImg from "../assets/images/views.jpg";
import flowerImg from "../assets/images/flowers2.jpg"
import summerweddingImg from "../assets/images/summer-wedding.jpg"

export default function Home() {
  return (
    <div className="home-page py-5">
      <div className="hero-section custom-hero-mt position-relative text-center text-white mb-5">
  <div className="hero-overlay position-absolute w-100 h-100"></div>
  <img
    src={hotelImg}  // reuse your hotel image or any banner image
    alt="Luxury Hotel"
    className="hero-img w-100"
  />
  <div className="hero-content position-absolute top-50 start-50 translate-middle">
    <h1 className="display-3 fw-bold mb-3">Welcome to Kings Regency</h1>
    <p className="lead mb-4" style={{color: "white"}}>Experience unmatched comfort and elegance for your stay or special event.</p>
    <div className="d-flex justify-content-center gap-3 flex-wrap">
      <button className="btn btn-primary btn-lg">Book Now</button>
      <button className="btn btn-outline-light btn-lg">Plan Your Event</button>
      <button className="btn btn-warning btn-lg text-dark">View Rooms</button>
    </div>
  </div>
</div>

<div className="container my-5">
  <h2 className="text-center mb-4 fw-bold fs-1">Upcoming Events & Offers</h2>
  <div id="eventsCarousel" className="carousel slide" data-bs-ride="carousel">
    <div className="carousel-inner">
      <div className="carousel-item active">
        <div className="position-relative">
          <img src={summerweddingImg} className="d-block w-100 rounded" alt="Summer Wedding" />
          <div className="carousel-caption d-flex flex-column justify-content-center align-items-center">
            <h3 className="fw-bold">Summer Wedding Package</h3>
            <p className="fs-5 text-wheat ">Enjoy 25% Off on your dream summer wedding.</p>
            <a href="/book" className="btn btn-warning btn-sm text-dark fw-bold mt-2">Book Now</a>
          </div>
        </div>
      </div>
      <div className="carousel-item">
        <div className="position-relative">
          <img src={flowerImg} className="d-block w-100 rounded" alt="Festival Nights" />
          <div className="carousel-caption d-flex flex-column justify-content-center align-items-center">
            <h3 className="fw-bold">Floral Decorations</h3>
            <p className="fs-5 text-muted">Enjoy 25% Off on your dream summer Floaral Decorations.</p>
            <a href="/events" className="btn btn-warning btn-sm text-dark fw-bold mt-2">Explore</a>
          </div>
        </div>
      </div>
      <div className="carousel-item">
        <div className="position-relative">
          <img src={michaelImg} className="d-block w-100 rounded" alt="Pool Parties" />
          <div className="carousel-caption d-flex flex-column justify-content-center align-items-center">
            <h3 className="fw-bold">Wedding dresses</h3>
            <p className="fs-5 text-muted">Enjoy 25% Off on your dream summer Wedding Dresses.</p>
            <a href="/offers" className="btn btn-warning btn-sm text-dark fw-bold mt-2">See Offers</a>
          </div>
        </div>
      </div>
    </div>

    <button className="carousel-control-prev" type="button" data-bs-target="#eventsCarousel" data-bs-slide="prev">
      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Previous</span>
    </button>
    <button className="carousel-control-next" type="button" data-bs-target="#eventsCarousel" data-bs-slide="next">
      <span className="carousel-control-next-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Next</span>
    </button>
  </div>
</div>


 <div className="container my-5">
  <h2 className="text-center mb-5 fw-bold fs-1">Why Choose Us</h2>

  {/* Award-Winning Service */}
  <div className="row align-items-center g-4 mb-5">
    <div className="col-md-6">
      <h3 className="fw-bold mb-3 text-secondary">Award-Winning Service</h3>
      <p className="fs-5">
        Experience hospitality like never before. Our staff is trained to anticipate your every need,
        offering warm personalized service that has earned us prestigious global awards.
      </p>
      <p className="text-muted">
        From seamless check-ins to thoughtful surprises in your room, we make sure every moment
        of your stay is exceptional.
      </p>
    </div>
    <div className="col-md-6">
      <div
        className="feature-img rounded"
        style={{
          backgroundImage: `url(${awardImg})`,
          height: "320px",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>
    </div>
  </div>

  {/* 5-Star Cuisine */}
  <div className="row align-items-center g-4 mb-5 flex-md-row-reverse">
    <div className="col-md-6">
      <h3 className="fw-bold mb-3 text-secondary">5-Star Cuisine</h3>
      <p className=" fs-5">
        Indulge in a culinary journey curated by award-winning chefs. From local delicacies
        to international gourmet classics, every dish is a work of art crafted with fresh, premium ingredients.
      </p>
      <p className="text-muted">
        Pair your meals with our exclusive wine selections and enjoy intimate dining under the stars
        or lavish banquet experiences.
      </p>
    </div>
    <div className="col-md-6">
      <div
        className="feature-img rounded"
        style={{
          backgroundImage: `url(${cuisineImg})`,
          height: "320px",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>
    </div>
  </div>

  {/* Infinity Pool */}
  <div className="row align-items-center g-4 mb-5">
    <div className="col-md-6">
      <h3 className="fw-bold mb-3 text-secondary">Infinity Pool</h3>
      <p className="fs-5">
        Dive into serenity. Our crystal-clear infinity pool seems to melt into the horizon,
        offering spectacular views while you bask in the sun.
      </p>
      <p className="text-muted">
        Sip on signature cocktails from our poolside bar or enjoy a private sunset swim,
        making unforgettable memories in pure luxury.
      </p>
    </div>
    <div className="col-md-6">
      <div
        className="feature-img rounded"
        style={{
          backgroundImage: `url(${poolImg})`,
          height: "320px",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>
    </div>
  </div>

  {/* Breathtaking Views */}
  <div className="row align-items-center g-4 mb-5 flex-md-row-reverse">
    <div className="col-md-6">
      <h3 className="fw-bold mb-3 text-secondary">Breathtaking Views</h3>
      <p className="fs-5">
        Wake up to panoramic vistas of lush hills, shimmering lakes, or golden sunsets.
        Every corner of our property is designed to showcase nature’s finest spectacles.
      </p>
      <p className="text-muted">
        Whether you’re enjoying morning tea on your balcony or a romantic dinner by the terrace,
        these views will etch themselves into your heart forever.
      </p>
    </div>
    <div className="col-md-6">
      <div
        className="feature-img rounded"
        style={{
          backgroundImage: `url(${viewsImg})`,
          height: "320px",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>
    </div>
  </div>
</div>




      {/* Carousel Section */}
      <div className="container mb-5">
        <div className="carousel-container shadow-lg rounded overflow-hidden">
          <Carousel
            autoPlay
            infiniteLoop
            showThumbs={false}
            showStatus={false}
            interval={3500}
          >
            <div>
              <img src={hotelImg} alt="Hotel" className="carousel-img"/>
              <p className="legend">Luxury Hotel Rooms</p>
            </div>
            <div>
              <img src={eventImg} alt="Event Hall" className="carousel-img" />
              <p className="legend">Elegant Event Halls</p>
            </div>
            <div>
              <img src={weddingImg} alt="Wedding" className="carousel-img" />
              <p className="legend">Memorable Weddings</p>
            </div>
          </Carousel>
        </div>
      </div>

      {/* Stats Section */}
<div className="container mb-5">
  <div className="row justify-content-center g-4">
    <div className="col-10 col-md-4">
      <div className="stat-card text-center p-4 rounded h-100 bg-dark-blue">
        <h3 className="display-4 fw-bold gold-text">
          <CountUp end={200} duration={3} />+
        </h3>
        <p className="lead gold-text mt-2">Events Organized</p>
      </div>
    </div>
    <div className="col-10 col-md-4">
      <div className="stat-card text-center p-4 rounded h-100 bg-dark-blue">
        <h3 className="display-4 fw-bold gold-text">
          <CountUp end={500} duration={3} />+
        </h3>
        <p className="lead gold-text mt-2">Happy Clients</p>
      </div>
    </div>
    <div className="col-10 col-md-4">
      <div className="stat-card text-center p-4 rounded h-100 bg-dark-blue">
        <h3 className="display-4 fw-bold gold-text">
          <CountUp end={150} duration={3} />+
        </h3>
        <p className="lead gold-text mt-2">Luxury Rooms</p>
      </div>
    </div>
  </div>
</div>

<div className="container my-5 py-5">
  <div className="row align-items-center g-5">
    <div className="col-lg-6 order-2 order-lg-1">
      <h2 className="fw-bold mb-4 display-6">Find Us</h2>
      <p className=" fs-5 mb-4">
        Located in the heart of the city, with quick access to key attractions and transport hubs.
      </p>
      <div className="d-flex flex-column gap-3 fs-5">
        <div className="d-flex align-items-center">
          <i className="bi bi-geo-alt-fill text-primary fs-2 me-3"></i>
          <span className="text-muted"><strong>5 min walk</strong> to City Center</span>
        </div>
        <div className="d-flex align-items-center">
          <i className="bi bi-airplane-fill text-success fs-3 me-3"></i>
          <span className="text-muted"><strong>15 min drive</strong> from International Airport</span>
        </div>
        <div className="d-flex align-items-center">
          <i className="bi bi-train-front-fill text-danger fs-3 me-3"></i>
          <span className="text-muted"><strong>10 min</strong> from Main Railway Station</span>
        </div>
        <div className="d-flex align-items-center">
          <i className="bi bi-shop-window text-warning fs-3 me-3"></i>
          <span className="text-muted"><strong>2 min</strong> to Boutique Shopping Streets</span>
        </div>
      </div>
    </div>

    <div className="col-lg-6 order-1 order-lg-2">
  <div className="shadow rounded-4 overflow-hidden">
    <div className="ratio ratio-4x3">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126867.25389134387!2d79.99156468803504!3d7.163838232558057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae31d9c3e3b8627%3A0x57df6b0b20975a03!2s256%2F17%20Muhandiram%20Watta%2C%20Kandy%20-%20Colombo%20Rd%2C%20Pasyala%2011890!5e0!3m2!1sen!2slk!4v1719823857423!5m2!1sen!2slk"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Our Location"
      ></iframe>
    </div>
  </div>
</div>

  </div>
</div>




      {/* Testimonials Section */}
<div className="container testimonials text-center mb-5">
  <h2 className="mb-5 fw-bold text-dark fs-1">What Our Guests Say</h2>
  <div className="row g-4">
    <div className="col-md-4">
      <div className="testimonial-card bg-white p-4 rounded shadow hover-shadow transition">
        <img
          src={amandaJohnImg}
          alt="Amanda & John"
          className="testimonial-img mb-3"
        />
        <FaQuoteLeft className="fs-1 text-primary mb-3" />
        <p className="fst-italic text-muted mb-3">
          "Our wedding was absolutely perfect thanks to the team."
        </p>
        <div className="stars mb-2">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-warning" />
          ))}
        </div>
        <p className="fw-bold text-dark mt-2">- Amanda & John</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="testimonial-card bg-white p-4 rounded shadow hover-shadow transition">
        <img
          src={michaelImg}
          alt="Michael R."
          className="testimonial-img mb-3"
        />
        <FaQuoteLeft className="fs-1 text-success mb-3" />
        <p className="fst-italic text-muted mb-3">
          "I stayed here for a business trip. The room was luxurious and the dining experience was top-notch."
        </p>
        <div className="stars mb-2">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-warning" />
          ))}
        </div>
        <p className="fw-bold text-dark mt-2">- Michael R.</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="testimonial-card bg-white p-4 rounded shadow hover-shadow transition">
        <img
          src={michaelImg}
          alt="Michael R."
          className="testimonial-img mb-3"
        />
        <FaQuoteLeft className="fs-1 text-success mb-3" />
        <p className="fst-italic text-muted mb-3">
          "I stayed here for a business trip. The room was luxurious and the dining experience was top-notch."
        </p>
        <div className="stars mb-2">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-warning" />
          ))}
        </div>
        <p className="fw-bold text-dark mt-2">- Michael R.</p>
      </div>
    </div>
  </div>
</div>

    </div>
  );
}
