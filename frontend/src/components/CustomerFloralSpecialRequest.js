import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../assets/css/FloralRequestForm.css";
import customizationGuide from "../assets/images/customizationGuide.png";
import customizationGuide2 from "../assets/images/customizationGuide2.png";
import photographyGuide from "../assets/images/photographyGuide.png";
import mensAttireGuide from "../assets/images/mensAttireGuide.png";
import bridalGuide from "../assets/images/bridalGuide.png";
import floralGuide from "../assets/images/floralGuide.png";


const CustomerFloralSpecialRequest = () => {

const floralSteps = [
  { title: "Event & Date", desc: "Specify the event type and date so we can plan floral delivery and setup." },
  { title: "Theme & Style", desc: "Share your preferred theme — romantic, modern, boho, or traditional." },
  { title: "Color Palette & Flowers", desc: "Select colors and flower types, noting preferences or allergies." },
  { title: "Items & Quantities", desc: "Choose entrance arches, stage backdrops, centerpieces, bouquets, etc." },
  { title: "Venue Measurements", desc: "Provide dimensions, ceiling height, and venue restrictions." },
  { title: "Inspiration & References", desc: "Upload images or mood boards to guide the design." },
  { title: "Budget & Priorities", desc: "Share your budget and highlight priority items." },
  { title: "Delivery & Setup Timeline", desc: "Choose delivery/setup windows and any coordination notes." },
  { title: "Review & Confirm", desc: "Check proposals, approve or request revisions." },
  { title: "Final Payment & Coordination", desc: "Complete payment or deposit and finalize schedule." },
];

const bridalSteps = [
  { title: "Event & Date", desc: "Specify the wedding or event date and venue for bridal fittings and planning." },
  { title: "Bride & Bridal Party Details", desc: "Provide sizes and preferences for bride, bridesmaids, and flower girls." },
  { title: "Dress Style & Theme", desc: "Choose preferred dress styles, colors, and overall theme." },
  { title: "Accessories & Jewelry", desc: "Specify accessories like veils, shoes, and jewelry." },
  { title: "Fabric & Material Choices", desc: "Select fabrics and materials according to comfort and style." },
  { title: "Fittings & Measurements", desc: "Provide accurate measurements for perfect tailoring." },
  { title: "Inspiration & References", desc: "Upload images, sketches, or links to dresses you like." },
  { title: "Budget & Priorities", desc: "Share budget and highlight important aspects." },
  { title: "Review & Confirm", desc: "Check mockups and confirm final selections." },
  { title: "Delivery & Coordination", desc: "Finalize delivery dates and fitting schedules." },
];

const mensSteps = [
  { title: "Event & Date", desc: "Specify event type, date, and venue for suit preparation." },
  { title: "Groom & Groomsmen Details", desc: "Provide sizes and preferences for groom and groomsmen." },
  { title: "Suit Style & Theme", desc: "Choose suit styles, colors, and overall theme." },
  { title: "Accessories & Footwear", desc: "Specify ties, cufflinks, shoes, and other accessories." },
  { title: "Fabric & Material Choices", desc: "Select fabrics according to style and comfort." },
  { title: "Fittings & Alterations", desc: "Schedule fittings and note any required adjustments." },
  { title: "Inspiration & References", desc: "Upload images or reference links for guidance." },
  { title: "Budget & Priorities", desc: "Share budget range and highlight key priorities." },
  { title: "Review & Confirm", desc: "Check previews and confirm final selections." },
  { title: "Delivery & Coordination", desc: "Finalize delivery dates and venue coordination." },
];

const photoVideoSteps = [
  { title: "Event & Date", desc: "Specify event type, date, venue, and timing for coverage." },
  { title: "Coverage Requirements", desc: "Choose photography, videography, or both, and duration." },
  { title: "Style Preferences", desc: "Specify preferred styles: candid, cinematic, drone shots, etc." },
  { title: "Key Moments & Shots", desc: "List important moments and people to capture." },
  { title: "Special Requests", desc: "Mention any creative or unique shots." },
  { title: "Attachments & References", desc: "Upload reference photos, sample videos, or mood boards." },
  { title: "Equipment & Venue Notes", desc: "Inform about lighting, space restrictions, or special setups." },
  { title: "Budget & Packages", desc: "Share your budget and priorities for coverage." },
  { title: "Review & Confirm", desc: "Check the plan and confirm final selections." },
  { title: "Delivery & Final Coordination", desc: "Finalize timelines for photo/video delivery and event day coordination." },
];


  return (
    <>
<img src={customizationGuide} alt="Background" className="full-screen-img" />
<img src={customizationGuide2} alt="Background" className="full-screen-img" />
<br></br>
<br></br>
<div className="customization-intro">

  <div className="intro-content">
    <h1>Event Customization</h1>
    <p className="general-info">
      Personalize every detail of your special day with our unique customization options.
      From décor to attire, we make your celebration truly yours.
    </p>

    <div className="customization-types">
      <div className="type-card">
        <h2>Floral Decoration</h2>
        <p>Elegant floral designs to create vibrant and unforgettable event spaces.</p>
      </div>

      <div className="type-card">
        <h2>Bridal Attire</h2>
        <p>Timeless and modern styles to make every bride shine on her big day.</p>
      </div>

      <div className="type-card">
        <h2>Men’s Attire</h2>
        <p>Sharp and stylish suits tailored for grooms and groomsmen.</p>
      </div>

      <div className="type-card">
        <h2>Photography & Videography</h2>
        <p>Creative photo and video packages to capture every precious moment.</p>
      </div>
    </div>
  </div>
</div>
<br></br>
<br></br>
<br></br>
<br></br>


<div className="customizationSubDiv">
<h1>Floral Customization</h1>
<br></br>
<p>Floral customization is all about bringing your vision to life with creative, elegant, and personalized décor. You can choose from a wide variety of flowers, colors, and styles to perfectly match the theme of your event. Whether it’s grand entrance arches, stylish name boards, stage backdrops, or table centerpieces, every arrangement is carefully designed to add beauty and meaning to your special day. Our team ensures that each floral element reflects your personality and creates an unforgettable atmosphere for you and your guests.</p>
<br></br>
<img src={floralGuide} alt="Background" className="half-screen-img" />
<div className="floral-request-guide">
  <header className="guide-header">
    <h2>Bridal Customization — Step-by-Step Guide</h2>
    <p className="guide-lead">
      Follow these steps to submit your bridal customization request. The more details you share, the better we can tailor the attire and accessories for the bride and bridal party.
    </p>
  </header>

  <ol className="guide-steps">
    {bridalSteps.map((step, index) => (
      <li key={index} className="step">
        <div className="step-badge">{index + 1}</div>
        <div className="step-content">
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </div>
      </li>
    ))}
  </ol>

  <footer className="guide-footer">
    <p>
      <strong>Pro tip:</strong> Provide accurate measurements, reference images, and fabric preferences for the best fit and design.
    </p>
  </footer>
</div>
</div>

<br /><br /><br /><br />

<div className="customizationSubDiv">
<h1>Bridal Customization</h1>
<br />
<p>
Bridal customization ensures that every detail of the bride’s attire is perfectly tailored to her vision. From elegant gowns and bridesmaid dresses to accessories like veils, shoes, and jewelry, each piece is carefully selected to match the theme and style of the wedding. Our designers work closely with you to create a cohesive and stunning bridal look that highlights personality, comfort, and elegance, making your special day unforgettable.
</p>
<br />
<img src={bridalGuide} alt="Background" className="half-screen-img" />
<div className="floral-request-guide">
  <header className="guide-header">
    <h2>Bridal Customization — Step-by-Step Guide</h2>
    <p className="guide-lead">
      Follow these steps to submit your bridal customization request. The more details you share, the better we can tailor the attire and accessories for the bride and bridal party.
    </p>
  </header>

  <ol className="guide-steps">
    {bridalSteps.map((step, index) => (
      <li key={index} className="step">
        <div className="step-badge">{index + 1}</div>
        <div className="step-content">
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </div>
      </li>
    ))}
  </ol>

  <footer className="guide-footer">
    <p>
      <strong>Pro tip:</strong> Provide accurate measurements, reference images, and fabric preferences for the best fit and design.
    </p>
  </footer>
</div>
</div>




<br /><br /><br /><br />

<div className="customizationSubDiv">
<h1>Men’s Attire Customization</h1>
<br />
<p>
Men’s attire customization allows the groom and groomsmen to look their absolute best for the special day. From stylish suits and tuxedos to accessories like ties, cufflinks, and shoes, every element is carefully chosen to match the wedding theme. Accurate measurements, fabric selections, and style preferences ensure a sharp, well-fitted look that complements the bridal party and enhances the overall elegance of the event.
</p>
<br />
<img src={mensAttireGuide} alt="Background" className="half-screen-img" />
<div className="floral-request-guide">
  <header className="guide-header">
    <h2>Men’s Attire Customization — Step-by-Step Guide</h2>
    <p className="guide-lead">
      Follow these steps to submit your men’s attire customization request. Clear details help us prepare perfectly tailored suits and accessories for the groom and groomsmen.
    </p>
  </header>

  <ol className="guide-steps">
    {mensSteps.map((step, index) => (
      <li key={index} className="step">
        <div className="step-badge">{index + 1}</div>
        <div className="step-content">
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </div>
      </li>
    ))}
  </ol>

  <footer className="guide-footer">
    <p>
      <strong>Pro tip:</strong> Share accurate measurements and style preferences to ensure the best fit and look.
    </p>
  </footer>
</div>
</div>




<br /><br /><br /><br />

<div className="customizationSubDiv">
<h1>Photography & Videography</h1>
<br />
<p>
Photography and videography customization lets you capture every important moment of your event exactly the way you envision it. From candid shots to cinematic videos, drone coverage, and creative storytelling, our team works closely with you to understand your style preferences. Every shot is carefully planned and executed to reflect the emotions, theme, and special moments of your celebration, creating memories you’ll cherish forever.
</p>
<br />
<img src={photographyGuide} alt="Background" className="half-screen-img" />
<div className="floral-request-guide">
  <header className="guide-header">
    <h2>Photography & Videography — Step-by-Step Guide</h2>
    <p className="guide-lead">
      Follow these steps to submit your photo and video customization request. Clear instructions help us capture every important moment just the way you want it.
    </p>
  </header>

  <ol className="guide-steps">
    {photoVideoSteps.map((step, index) => (
      <li key={index} className="step">
        <div className="step-badge">{index + 1}</div>
        <div className="step-content">
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </div>
      </li>
    ))}
  </ol>

  <footer className="guide-footer">
    <p>
      <strong>Pro tip:</strong> Upload reference images and provide venue details for the most accurate and creative coverage.
    </p>
  </footer>
</div>
</div>




    </>
  );
};

export default CustomerFloralSpecialRequest;
