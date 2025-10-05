import React, { useState } from "react";
import "../assets/css/Gallery.css";
import { FaTimes } from "react-icons/fa";

// dummy gallery data
const galleryItems = [
  {
    src: require("../assets/images/bridal1.jpg"),
    title: "Elegant Bridal Dress",
    description: "Intricate lace and modern silhouette to make your day unforgettable."
  },
  {
    src: require("../assets/images/hall1.jpg"),
    title: "Luxury Hall Arrangement",
    description: "Spacious, customizable hall with enchanting lighting and decor."
  },
  {
    src: require("../assets/images/flowers1.jpg"),
    title: "Flower Decorations",
    description: "Fresh blooms styled by expert florists to match your theme."
  },
  {
    src: require("../assets/images/event1.jpg"),
    title: "Event Planning",
    description: "From concept to execution, we handle everything to perfection."
  },
  {
    src: require("../assets/images/music1.jpg"),
    title: "Live Music & DJ",
    description: "Energetic bands & DJs to keep your guests entertained."
  }
];

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div className="container py-5 gallery-page">
      <h2 className="text-center mb-5 fw-bold">Our Gallery</h2>

      <div className="row g-4">
        {galleryItems.map((item, index) => (
          <div key={index} className="col-sm-6 col-md-4">
            <div className="gallery-card" onClick={() => setSelectedItem(item)}>
              <img src={item.src} alt={item.title} className="img-fluid rounded shadow" />
              <div className="overlay">
                <h5>{item.title}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedItem(null)}>
              <FaTimes />
            </button>
            <img src={selectedItem.src} alt={selectedItem.title} className="img-fluid rounded" />
            <h3 className="mt-3">{selectedItem.title}</h3>
            <p>{selectedItem.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
