import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../assets/css/CakeList.module.css";
import { useNavigate } from "react-router-dom";

export default function CakeList() {
  const [cakes, setCakes] = useState([]);
  const navigate = useNavigate();

  const userId = localStorage.getItem("customerId"); // logged-in user

  useEffect(() => {
    if (!userId) navigate("/login"); // redirect to login if not logged in

    axios
      .get("http://localhost:8070/api/cake-market")
      .then((res) => setCakes(res.data))
      .catch((err) => console.error("Error fetching cakes:", err));
  }, [navigate, userId]);

  const handleAddToCart = async (cake) => {
    if (!userId) {
      alert("Please login first!");
      return;
    }

    try {
      const res = await axios.post(`http://localhost:8070/api/cart/${userId}/add-cake`, {
        cakeId: cake._id,
        quantity: 1, // default quantity
      });

      if (res.data.success) {
        alert(`${cake.name} added to cart!`);
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Failed to add cake to cart");
    }
  };

  const handleBuyNow = (cake) => {
    const orderId = `ORDER_${Math.floor(Math.random() * 100000)}`;
    const amount = cake.price;

    window.payhere.onCompleted = function (orderId) {
      alert("Payment completed. OrderID: " + orderId);
    };

    window.payhere.onDismissed = function () {
      alert("Payment dismissed");
    };

    window.payhere.onError = function (error) {
      alert("Error:" + error);
    };

    const payment = {
      sandbox: true,
      merchant_id: "YOUR_PAYHERE_MERCHANT_ID",
      return_url: "http://localhost:3000/payment-success",
      cancel_url: "http://localhost:3000/payment-cancel",
      notify_url: "http://localhost:8070/api/payment-notify",
      order_id: orderId,
      items: cake.name,
      amount: amount,
      currency: "LKR",
      first_name: "Test",
      last_name: "User",
      email: "test@example.com",
      phone: "0771234567",
      address: "123, Test Street",
      city: "Colombo",
      country: "Sri Lanka",
    };

    window.payhere.startPayment(payment);
  };

  return (
    <div className={styles.cakeListContainer}>
      <h3 className={styles.title}>Available Cakes</h3>
      <div className={styles.row}>
        {cakes.map((cake) => (
          <div key={cake._id} className={styles.card}>
            {cake.image && (
              <img
                src={`http://localhost:8070${cake.image}`}
                alt="Cake"
                className={styles.cardImgTop}
              />
            )}
            <div className={styles.cardBody}>
              <h5 className={styles.cardTitle}>{cake.name}</h5>
              <p className={styles.cardText}>
                <strong>Size:</strong> {cake.size}
              </p>
              <p className={styles.cardText}>
                <strong>Flavour:</strong> {cake.flavour}
              </p>
              <p className={styles.cardText}>
                <strong>Topping:</strong> {cake.toppings}
              </p>
              <p className={styles.cardText}>
                <strong>Occasion:</strong> {cake.occasion}
              </p>
              <p className={styles.cardText}>{cake.content}</p>
              <p className="text-success">
                <strong>Price:</strong> Rs. {cake.price}
              </p>
            </div>
            <div className={styles.cardFooter}>{new Date(cake.createdAt).toLocaleDateString()}</div>
            <div className="d-flex justify-content-center">
              <button
                className="btn btn-primary"
                style={{ padding: "10px", margin: "20px" }}
                onClick={() => handleBuyNow(cake)}
              >
                Buy now
              </button>
              <button
                className="btn btn-outline-dark btn-md"
                style={{ padding: "10px", margin: "20px" }}
                onClick={() => handleAddToCart(cake)}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
      {cakes.length === 0 && <p className={styles.noCakesMsg}>No cakes found.</p>}
    </div>
  );
}
