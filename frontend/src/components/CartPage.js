import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "../assets/css/CartPage.module.css";
import customizationPlaceholder from "../assets/images/customization-placeholder.png";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [customizations, setCustomizations] = useState([]);
  const [cakesMap, setCakesMap] = useState({}); // map of cakeId -> cake details
  const navigate = useNavigate();
  const customizationImage = customizationPlaceholder;

  const userId = localStorage.getItem("customerId");
  if (!userId) navigate("/login");

  // Load cart from backend
  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://localhost:8070/api/cart/${userId}`)
      .then((res) => {
        if (res.data.success && res.data.cart) {
          setCart(res.data.cart.items || []);
          setCustomizations(res.data.cart.customizations || []);
        }
      })
      .catch(console.error);
  }, [userId]);

  // Load all cakes to get images
  useEffect(() => {
    axios
      .get("http://localhost:8070/api/cake-market")
      .then((res) => {
        const map = {};
        res.data.forEach((cake) => {
          map[cake._id] = cake;
        });
        setCakesMap(map);
      })
      .catch(console.error);
  }, []);

  // Update quantity
  const updateQuantity = (index, delta) => {
    const updatedCart = [...cart];
    const newQty = (updatedCart[index].quantity || 1) + delta;
    if (newQty > 0) {
      updatedCart[index].quantity = newQty;
      setCart(updatedCart);

      axios
        .post(`http://localhost:8070/api/cart/${userId}/add-cake`, updatedCart[index])
        .catch(console.error);
    }
  };

  // Remove cake
  const removeFromCart = (cakeId) => {
    axios
      .delete(`http://localhost:8070/api/cart/${userId}/remove-cake/${cakeId}`)
      .then((res) => {
        if (res.data.success) setCart(res.data.cart.items || []);
      })
      .catch(console.error);
  };

  // Remove customization
  const removeCustomization = (customizationId) => {
    axios
      .delete(`http://localhost:8070/api/cart/${userId}/remove-customization/${customizationId}`)
      .then((res) => {
        if (res.data.success) setCustomizations(res.data.cart.customizations || []);
      })
      .catch(console.error);
  };

  // Calculate total
  const totalAmount =
    [...cart.map((item) => (Number(item.price) || Number(cakesMap[item.cakeId]?.price) || 0) * (Number(item.quantity) || 1)),
     ...customizations.map((c) => Number(c.response?.quote) || 0)]
      .reduce((total, value) => total + value, 0);

  const handlePayment = () => {
    window.payhere.startPayment({
      sandbox: true,
      merchant_id: "YOUR_MERCHANT_ID",
      return_url: "http://localhost:3000/payment-success",
      cancel_url: "http://localhost:3000/payment-cancel",
      notify_url: "http://localhost:8070/api/payment/notify",
      order_id: "ORD" + Date.now(),
      items: "Cake & Customizations",
      amount: totalAmount,
      currency: "LKR",
      first_name: "Customer",
      last_name: "Name",
      email: "customer@example.com",
      phone: "0771234567",
      address: "Colombo",
      city: "Colombo",
      country: "Sri Lanka",
    });
  };

  return (
    <div className={styles.cartContainer}>
      <h2>Your Cart</h2>

      {cart.length === 0 && customizations.length === 0 ? (
        <p className={styles.emptyCart}>
          No items in cart. <Link to="/">Go back</Link>
        </p>
      ) : (
        <div className={styles.cartItems}>
          {/* Cakes */}
          {cart.map((item, index) => {
            const cake = cakesMap[item.cakeId] || {};
            return (
              <div key={item.cakeId || index} className={styles.cartItem}>
                <img src={cake.image ? `http://localhost:8070${cake.image}` : ""} alt={item.name} width="100" />
                <div className={styles.details}>
                  <h4>{item.name || cake.name}</h4>
                  <p><strong>Size:</strong> {item.size || cake.size}</p>
                  <p><strong>Flavour:</strong> {item.flavour || cake.flavour}</p>
                  <p><strong>Price:</strong> Rs. {item.price || cake.price}</p>

                  <div className={styles.quantityControl}>
                    <button onClick={() => updateQuantity(index, -1)}>-</button>
                    <span>{item.quantity || 1}</span>
                    <button onClick={() => updateQuantity(index, 1)}>+</button>
                  </div>

                  <button
                    className={styles.removeButton}
                    onClick={() => removeFromCart(item.cakeId)}
                    style={{ margin: "15px", width: "100px", marginLeft: "600px" }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}

          {/* Customizations */}
          {customizations.map((c, index) => (
            <div key={c.customizationId || index} className={styles.cartItem}>
              <img src={customizationImage} alt="Customization" width="100" />
              <div className={styles.details}>
                <h4>Customization Request</h4>
                {c.floralCustomization && <p>Floral customization requested</p>}
                {c.bridalAttireCustomization && <p>Bridal customization requested</p>}
                {c.mensAttireCustomization && <p>Men’s attire customization requested</p>}
                {c.photoVideoCustomization && <p>Photography/Videography customization requested</p>}
                {c.response && <p><strong>Quote:</strong> Rs. {c.response.quote}</p>}

                <button
                  className={styles.removeButton}
                  onClick={() => removeCustomization(c.customizationId)}
                  style={{ margin: "10px" }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <hr />
      <div className={styles.totalSection}>
        <h4>Total: Rs. {totalAmount}</h4>
        <button className="btn btn-success" onClick={handlePayment} style={{ width: "100px" }}>
          Pay Now
        </button>
      </div>
    </div>
  );
}
