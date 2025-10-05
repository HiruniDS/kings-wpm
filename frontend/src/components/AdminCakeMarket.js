import React, { useState } from "react";
import axios from "axios";

export default function AdminCakeMarket({ onCakeAdded }) {
  const [form, setForm] = useState({
    name: "",
    size: "",
    flavour: "",
    topping: "",
    occasion: "",
    price: "",
    content: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();

    data.append("name", form.name);
    data.append("size", form.size);
    data.append("flavour", form.flavour);
    data.append("topping", form.topping);
    data.append("occasion", form.occasion);
    data.append("price", form.price);
    data.append("content", form.content);
    data.append("image", form.image);

    setLoading(true);
    axios
      .post("http://localhost:8070/api/cake-market", data)
      .then(() => {
        alert("Cake added!");
        setForm({
          name: "",
          size: "",
          flavour: "",
          topping: "",
          occasion: "",
          price: "",
          content: "",
          image: null,
        });
        if (onCakeAdded) onCakeAdded();
      })
      .catch((err) => {
        console.error("Cake upload error:", err.response?.data || err.message);
        alert("Error adding Cake!");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="add-notice-form">
      <h2 className="text-light">Add Cake to the Market</h2>
      <hr/>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Size"
          value={form.size}
          onChange={(e) => setForm({ ...form, size: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Flavour"
          value={form.flavour}
          onChange={(e) => setForm({ ...form, flavour: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Topping"
          value={form.topping}
          onChange={(e) => setForm({ ...form, topping: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Occasion"
          value={form.occasion}
          onChange={(e) => setForm({ ...form, occasion: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
        <input
          className="form-control mb-2"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          type="file"
          onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
        />
        <button className="btn btn-primary w-100" type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Cake"}
        </button>
      </form>
    </div>
  );
}
