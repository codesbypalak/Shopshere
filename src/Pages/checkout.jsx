import React, { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import "./CSS/checkout.css";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { all_product, cartItems, getTotalCartAmount} =
    useContext(ShopContext);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    payment: "",
    upiId: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [error, setError] = useState("");

  const cartProducts = all_product.filter(
    (product) => cartItems[product.id] > 0
  );

  const subtotal = getTotalCartAmount();
  const total = subtotal - discount;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const applyPromo = () => {
    if (promo === "SAVE10") setDiscount(10);
    else if (promo === "SAVE20") setDiscount(20);
    else {
      setDiscount(0);
      alert("Invalid Promo Code");
    }
  };

 
  const handlePlaceOrder = () => {
    if (
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.zip ||
      !form.payment
    ) {
      setError("⚠️ Please fill all billing details");
      return;
    }

    if (form.payment === "UPI" && !form.upiId) {
      setError("⚠️ Please enter UPI ID");
      return;
    }

    if (
      form.payment === "Card" &&
      (!form.cardNumber || !form.expiry || !form.cvv)
    ) {
      setError("⚠️ Please fill all card details");
      return;
    }

    if (cartProducts.length === 0) {
      setError("Your cart is empty");
      return;
    }

    setError("");

    const cartData = cartProducts.map((item) => ({
      name: item.name,
      price: item.new_price,
      qty: cartItems[item.id],
    }));

   
    navigate("/ordersucces", {
      state: {
        cartProducts: cartData,
        subtotal,
        discount,
        totalAmount: total,
        customer: form,
      },
    });
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      {error && <p className="error">{error}</p>}

      <div className="checkout-wrapper">

       
        <div className="checkout-form">
          <h2>Billing Details</h2>

          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
          />

          <input
            type="text"
            name="zip"
            placeholder="Zip Code"
            value={form.zip}
            onChange={handleChange}
          />

          <h3>Payment Method</h3>

          <div className="payment-method">
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="COD"
                onChange={handleChange}
              />
              Cash on Delivery
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="UPI"
                onChange={handleChange}
              />
              UPI
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Card"
                onChange={handleChange}
              />
              Credit / Debit Card
            </label>
          </div>

         
          {form.payment === "UPI" && (
            <div className="payment-details">
              <input
                type="text"
                name="upiId"
                placeholder="Enter UPI ID (example@upi)"
                value={form.upiId}
                onChange={handleChange}
              />
            </div>
          )}

        
          {form.payment === "Card" && (
            <div className="payment-details">
              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number"
                value={form.cardNumber}
                onChange={handleChange}
              />

              <input
                type="text"
                name="expiry"
                placeholder="Expiry Date (MM/YY)"
                value={form.expiry}
                onChange={handleChange}
              />

              <input
                type="text"
                name="cvv"
                placeholder="CVV"
                value={form.cvv}
                onChange={handleChange}
              />
            </div>
          )}
        </div>

       
        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cartProducts.map((item) => (
            <div key={item.id} className="summary-item">
              <span>
                {item.name} × {cartItems[item.id]}
              </span>
              <span>${item.new_price * cartItems[item.id]}</span>
            </div>
          ))}

          <hr />

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Discount</span>
            <span>-${discount}</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>${total}</span>
          </div>

          <div className="promo-box">
            <input
              type="text"
              placeholder="Promo Code"
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
            />
            <button onClick={applyPromo}>Apply</button>
          </div>

          <button className="checkout-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;