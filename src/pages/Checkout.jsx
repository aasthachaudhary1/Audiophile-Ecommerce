
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cartItems, clearCart } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pinCode, setPinCode] = useState("");

  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [pinError, setPinError] = useState("");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    let hasError = false;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[6-9]\d{9}$/;
    const pinPattern = /^\d{6}$/;

    if (!emailPattern.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (!phonePattern.test(phone.trim())) {
      setPhoneError("Please enter a valid 10-digit phone number.");
      hasError = true;
    } else {
      setPhoneError("");
    }

    if (!pinPattern.test(pinCode.trim())) {
      setPinError("Please enter a valid 6-digit PIN code.");
      hasError = true;
    } else {
      setPinError("");
    }

    if (hasError) return;

    if (cartItems.length === 0) return;

    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <main className="checkout-success">
        <h1>THANK YOU FOR YOUR ORDER!</h1>
        <p>Your order has been placed successfully.</p>
        <Link to="/" className="checkout-button">
          BACK TO HOME
        </Link>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="checkout-empty">
        <h1>YOUR CART IS EMPTY</h1>
        <Link to="/" className="checkout-button">
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1>CHECKOUT</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section>
            <h2>BILLING DETAILS</h2>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="text"
                inputMode="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                aria-invalid={Boolean(emailError)}
                required
              />

              {emailError && (
                <p className="validation-error">
                  {emailError}
                </p>
              )}
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Enter 10-digit phone number"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setPhoneError("");
                }}
                aria-invalid={Boolean(phoneError)}
                required
              />

              {phoneError && (
                <p className="validation-error">
                  {phoneError}
                </p>
              )}
            </div>
          </section>

          <section>
            <h2>SHIPPING DETAILS</h2>

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                placeholder="Enter your address"
                required
              />
            </div>

            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                placeholder="Enter your city"
                required
              />
            </div>

            <div className="form-group">
              <label>PIN Code</label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Enter 6-digit PIN code"
                value={pinCode}
                onChange={(e) => {
                  setPinCode(e.target.value);
                  setPinError("");
                }}
                aria-invalid={Boolean(pinError)}
                required
              />

              {pinError && (
                <p className="validation-error">
                  {pinError}
                </p>
              )}
            </div>
          </section>

          <section>
            <h2>PAYMENT DETAILS</h2>

            <div className="form-group">
              <label>Payment Method</label>
              <select required defaultValue="">
                <option value="" disabled>
                  Select payment method
                </option>
                <option value="cod">Cash on Delivery</option>
                <option value="upi">UPI (Demo)</option>
                <option value="card">Credit / Debit Card (Demo)</option>
              </select>
            </div>
          </section>

          <button type="submit" className="place-order-button">
            PLACE ORDER
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>SUMMARY</h2>

          {cartItems.map((item) => (
            <div className="checkout-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
              </div>

              <strong>
                ${(item.price * item.quantity).toLocaleString("en-US")}
              </strong>
            </div>
          ))}

          <div className="checkout-total">
            <span>TOTAL</span>
            <strong>${total.toLocaleString("en-US")}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
