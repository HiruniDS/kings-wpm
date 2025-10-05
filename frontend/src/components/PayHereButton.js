import React from "react";

export default function PayHereButton({ amount, customer, items }) {
  
  const handlePay = () => {
    const payment = {
      sandbox: true, 
      merchant_id: "YOUR_MERCHANT_ID", 
      return_url: "http://localhost:3000/payment-success",
      cancel_url: "http://localhost:3000/payment-cancel",
      notify_url: "http://localhost:8070/api/payhere-ipn", 

      order_id: "ORDER12345",
      items: items || "Event Package Booking",
      amount: amount,
      currency: "LKR",
      first_name: customer.firstName,
      last_name: customer.lastName,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      country: "Sri Lanka",
    };

    // start payment
    window.payhere.startPayment(payment);
  };

  return (
    <button className="btn btn-success" onClick={handlePay}>
      Pay Now with PayHere
    </button>
  );
}
