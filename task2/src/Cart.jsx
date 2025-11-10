import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

 
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  
  const removeFromCart = (id) => {
    const updatedCart = [];
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id !== id) {
        updatedCart.push(cart[i]);
      }
    }
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };


  const calculateTotal = () => {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];
      const price = parseInt(item.price.replace(/,/g, ""));
      total += price * (item.quantity || 1);
    }
    return total;
  };


  const handleBuy = () => {
    const total = calculateTotal();
    navigate("/buy", { state: { total } });
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid black",
                margin: "10px auto",
                width: "400px",
                padding: "10px",
                borderRadius: "10px",
              }}
            >
              <h2>{item.name}</h2>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  color: "black",
                  padding: "8px 15px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Total Amount: ₹{calculateTotal()}</h2>

          <button
            onClick={handleBuy}
            style={{
              color: "black",
              padding: "12px 20px",
              border: "none",
              borderRadius: "10px",
              marginTop: "20px",
              cursor: "pointer",
            }}
          >
            Proceed to Buy
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
