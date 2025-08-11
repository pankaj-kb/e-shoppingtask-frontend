import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLoader } from "../../context/LoaderContext";
import itemsService from "../../api/itemsService";
import "./PaymentPage.css";

const PaymentPage = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState(null);
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const handlePayment = (e) => {
    e.preventDefault();
    setError(null);
    setStep(2);
  };

  const handleOtp = async (e) => {
    e.preventDefault();
    setError(null);
    showLoader();
    try {
      await itemsService.createOrder({});
      hideLoader();
      navigate("/orders");
    } catch (err) {
      setError(err.message || "Failed to create order");
      hideLoader();
    }
  };

  return (
    <div className="payment-page-root">
      <h2>Confirm Payment</h2>
      {error && <div className="payment-error">{error}</div>}
      {step === 1 && (
        <form className="payment-form" onSubmit={handlePayment}>
          <label>
            Card Number
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              required
              maxLength={16}
            />
          </label>
          <label>
            Expiry (MM/YY)
            <input
              type="text"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              required
              maxLength={5}
            />
          </label>
          <label>
            CVV
            <input
              type="password"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              required
              maxLength={4}
            />
          </label>
          <button type="submit">Proceed to OTP</button>
        </form>
      )}
      {step === 2 && (
        <form className="payment-form" onSubmit={handleOtp}>
          <label>
            Enter OTP
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength={6}
            />
          </label>
          <button type="submit">Pay & Place Order</button>
        </form>
      )}
    </div>
  );
};

export default PaymentPage;
