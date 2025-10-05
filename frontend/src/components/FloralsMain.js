import React from "react";
import { useEffect, useRef, useState } from 'react';
import "../assets/css/FloralsMain.css";
import { Link } from "react-router-dom";
import FloralMain from "../assets/images/floralMain.jpg";
import Order1 from "../assets/images/order1.jpg";
import Order2 from "../assets/images/order2.jpg";
import Order3 from "../assets/images/order3.jpg";
import Order4 from "../assets/images/order4.jpg";
import Order5 from "../assets/images/order5.jpg";
import Crown from "../assets/images/crown.png";
import TableDecor from "../assets/images/tableDecor.jpg";
import Fountain from "../assets/images/fountain.jpg";
import WedCar from "../assets/images/wedCar.jpg";
import EntranceArch from "../assets/images/entranceArch.jpg";
import SeteeBack from "../assets/images/setteback.jpg";
import Poruwa from "../assets/images/poruwa.jpg";
import SpecialService from "../assets/images/specialService.jpg";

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

  return (

    <>
    <div className="mainContainer">
    <img src={FloralMain} alt="main" className="bgImage" />
    <div className="overlay">
        <h2 className="text-light fw-bold" style={{fontSize: "50px"}}>
        Where Dreams Come True
        </h2>
        <p className="text-light">Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
        <div className="buttons">
          
        <Link to="/customization">
        <button className="btn btn-primary btn-lg" >Our Designs</button>
        </Link>

        <Link to="/customer-florals-special-request">
          <button className="btn btn-outline-light btn-lg">Customize My Order</button>
        </Link>
        <Link to="/floral-normal-request">
          <button className="btn btn-warning btn-lg text-dark">Get Started</button>
        </Link>
        </div>
    </div>
    </div>

    <div className="text-dark fw-lighter " style={{fontSize: "50px", textAlign: "center"}}>Weddings by King's Regency</div>

    <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
    <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="3" aria-label="Slide 4"></button>
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="4" aria-label="Slide 5"></button>
    </div>

   <div className="carousel-wrapper">
  <div className="carousel-inner">
    <div className="carousel-item active" data-bs-interval="3000">
      <img src={Order1} className="d-block w-100 blur-bg" alt="Slide 1" />
      <div className="carousel-caption d-none d-md-block slide-content-wrapper">
        <div className="inner">
          <div className="inner1 slide-in-left">
            <h5>First Slide Label</h5>
            <p>VENUE</p>
            <p>DATE</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit...</p>
            <button>VIEW MORE</button>
          </div>
          <div className="inner2 slide-in-right">
            <img src={Order1} className="content-image" alt="Inner Visual" />
          </div>
        </div>
      </div>
    </div>

    <div className="carousel-item" data-bs-interval="3000">
      <img src={Order2} className="d-block w-100 blur-bg" alt="Slide 2" />
      <div className="carousel-caption d-none d-md-block slide-content-wrapper">
        <div className="inner">
          <div className="inner1 slide-in-left">
            <h5>First Slide Label</h5>
            <p>VENUE</p>
            <p>DATE</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit...</p>
            <button>VIEW MORE</button>
          </div>
          <div className="inner2 slide-in-right">
            <img src={Order2} className="content-image" alt="Inner Visual" />
          </div>
        </div>
      </div>
    </div>

    <div className="carousel-item" data-bs-interval="3000">
      <img src={Order3} className="d-block w-100 blur-bg" alt="Slide 3" />
      <div className="carousel-caption d-none d-md-block slide-content-wrapper">
        <div className="inner">
          <div className="inner1 slide-in-left">
            <h5>First Slide Label</h5>
            <p>VENUE</p>
            <p>DATE</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit...</p>
            <button>VIEW MORE</button>
          </div>
          <div className="inner2 slide-in-right">
            <img src={Order3} className="content-image" alt="Inner Visual" />
          </div>
        </div>
      </div>
    </div>

    <div className="carousel-item" data-bs-interval="3000">
      <img src={Order4} className="d-block w-100 blur-bg" alt="Slide 4" />
      <div className="carousel-caption d-none d-md-block slide-content-wrapper">
        <div className="inner">
          <div className="inner1 slide-in-left">
            <h5>First Slide Label</h5>
            <p>VENUE</p>
            <p>DATE</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit...</p>
            <button>VIEW MORE</button>
          </div>
          <div className="inner2 slide-in-right">
            <img src={Order4} className="content-image" alt="Inner Visual" />
          </div>
        </div>
      </div>
    </div>

    <div className="carousel-item" data-bs-interval="3000">
      <img src={Order5} className="d-block w-100 blur-bg" alt="Slide 5" />
      <div className="carousel-caption d-none d-md-block slide-content-wrapper">
        <div className="inner">
          <div className="inner1 slide-in-left">
            <h5>First Slide Label</h5>
            <p>VENUE</p>
            <p>DATE</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit...</p>
            <button>VIEW MORE</button>
          </div>
          <div className="inner2 slide-in-right">
            <img src={Order5} className="content-image" alt="Inner Visual" />
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
    </button>
    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
    </button>
    </div>


    <div className="heading">Special Services By Kings Regency</div>
          {/* Special Services Section */}
      <div className="specialServices">
        <div
          className={`content ${isSpecialVisible ? "slide-up" : "hidden"}`}
          ref={specialRef}
        >
          <img src={Crown} alt="Crown" />
          <p>SAMAN FLORA SPECIAL TEAM</p>
          <h1>THE SPECIAL SERVICE</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nisi iste quae dicta
            qui quo placeat iusto accusantium nostrum! A nobis quis id quibusdam eligendi ipsum!
            Molestiae corrupti officia quaerat?
          </p>
        </div>

        <div className="img">
          <img src={SpecialService} alt="Special Service" />
        </div>

        <div className="image"></div>
      </div>

      <div className="getStarted">
        <div className="container">
          <img src={SeteeBack}></img>
          <h3>Type</h3>          
          <button>Get Started</button>
        </div>
        <div className="container">
          <img src={Fountain}></img>
          <h3>Type</h3>          
          <button>Get Started</button>
        </div>
        <div className="container">
          <img src={EntranceArch}></img>
          <h3>Type</h3>
          <button>Get Started</button>
        </div>
        <div className="container">
          <img src={Poruwa}></img>
          <h3>Type</h3>
          <button>Get Started</button>
        </div>
        <div className="container">
          <img src={WedCar}></img>
          <h3>Type</h3>
          <button>Get Started</button>
        </div>
        <div className="container">
          <img src={TableDecor}></img>
          <h3>Type</h3>
          <button>Get Started</button>
        </div>
      </div>

    <div className="heading">WHAT OUR CUSTOMERS SAY</div>

      <div className="testimonials">
        <div className="container">
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita molestiae, quisquam quasi illum quo, voluptates cum rerum enim beatae nihil tempore delectus placeat ducimus dignissimos deserunt corporis nulla facilis suscipit.</p>
          <h5>Mr.Sharuka Sunthush</h5>
        </div>
        <div className="container">
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita molestiae, quisquam quasi illum quo, voluptates cum rerum enim beatae nihil tempore delectus placeat ducimus dignissimos deserunt corporis nulla facilis suscipit.</p>
          <h5>Mr.Sharuka Sunthush</h5>
        </div>
        <div className="container">
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita molestiae, quisquam quasi illum quo, voluptates cum rerum enim beatae nihil tempore delectus placeat ducimus dignissimos deserunt corporis nulla facilis suscipit.</p>
          <h5>Mr.Sharuka Sunthush</h5>
        </div>
      </div>
    
    
    
    </>

  );
}
