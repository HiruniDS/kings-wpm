import React, { useEffect, useState } from "react";
import axios from "axios";

function CFloralDecorByType({ type }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8070/api/floralDecor/type/${type}`)
      .then(res => {
        const availableOnly = res.data.filter(item => item.availability === true);
        setItems(availableOnly);
      })
      .catch(err => console.error("Error fetching decor by type", err));
  }, [type]);

  return (
    <div>
      <h3>Available Floral Items: {type}</h3>
      {items.map(item => (
        <div key={item._id} className="border p-3 mb-3 rounded shadow-sm">
          {/* ✅ Image (if available) */}
          {item.images && item.images.length > 0 && (
            <img
              src={`http://localhost:8070${item.images[0]}`} // prepend backend server URL
              alt={item.name}
              style={{ width: "200px", height: "auto", objectFit: "cover", marginBottom: "10px" }}
            />
          )}

          <p><strong>{item.name}</strong> - Rs.{item.price}</p>
          <p>Type: {item.type}</p>
          <p>Size: {item.size}</p>
        </div>
      ))}
    </div>
  );
}

export default CFloralDecorByType;
