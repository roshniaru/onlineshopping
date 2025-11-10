import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Buy() {
  const location = useLocation();
  const navigate = useNavigate();
  const total = location.state?.total || 0;

  const [paymentMethod, setPaymentMethod] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handlePayment = () => {
    
    if (!paymentMethod) {
      setError("Please select a payment method!");
      return;
    }

    
    if (paymentMethod === "Online Payment" && pin.trim().length === 0) {
      setError("Please enter your 4-digit PIN!");
      return;
    }

    
    setError("");
    setConfirmed(true);

    
    localStorage.removeItem("cart");
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1> Payment Page</h1>
      <h2>Total Amount: ₹{total}</h2>

      {!confirmed ? (
        <>
          <div style={{ marginTop: "30px" }}>
            <h3>Select Payment Method:</h3>

            <label style={{ marginRight: "20px" }}>
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />{" "}
              Cash on Delivery
            </label>

            <label>
              <input
                type="radio"
                name="payment"
                value="Online Payment"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />{" "}
              Online Payment
            </label>
          </div>

          
          {paymentMethod === "Online Payment" && (
            <div style={{ marginTop: "20px" }}>
              <input
                type="password"
                maxLength="4"
                placeholder="Enter 4-digit PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                style={{
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid black",
                  textAlign: "center",
                  width: "150px",
                }}
              />
            </div>
          )}

          {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

          <button
            onClick={handlePayment}
            style={{
             
             
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              marginTop: "30px",
              cursor: "pointer",
            }}
          >
            Confirm Payment
          </button>
        </>
      ) : (
        <div style={{ marginTop: "50px" }}>
          <h2 style={{ color: "green" }}>order Confirmed!</h2>
          <p>Thank you for your purchase </p>
          <button
            onClick={() => navigate("/")}
            style={{
              backgroundColor: "skyblue",
              color: "black",
              padding: "10px 20px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              marginTop: "20px",
            }}
          >
            Back to Home...
          </button>
        </div>
      )}
    </div>
  );
}

export default Buy;
