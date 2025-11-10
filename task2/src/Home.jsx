import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home({ products }) {
  
  const navigate = useNavigate();
  const [cart, setCart] = useState([])
  const addToCart = (product, quantity) => {
    if (quantity > 0) {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];

     
      cart.push({
        id: product.id,
        name: product.product,
        price: product.price,
        quantity: quantity,
      });

      localStorage.setItem('cart', JSON.stringify(cart));
     
    } else {
      alert('Quantity must be greater than 0!');
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1 style={{ background: 'skyblue' }}>Online Shopping</h1>

      <div
        style={{display: 'grid',gridTemplateColumns: 'repeat(3,1fr)',gap: '20px', margin: '30px 0',
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: '1px solid black',padding: '10px',
            }}
          >
        <img
  src={product.image}
  alt={product.product}
  style={{
    width: '150px',height: '150px',objectFit: 'cover',borderRadius: '10px',
  }}
/>

            <h2>{product.product}</h2>
            <p>Price: {product.price}</p>
            <p>Offer: {product.offer}</p>
            <ProductQuantity product={product} onAdd={addToCart} />
          </div>
        ))}
      </div>

      <button
        style={{
          backgroundColor: 'skyblue',color: 'blue',padding: '10px 20px',border: 'none',cursor: 'pointer',borderRadius: '20px',marginLeft: '1300px',
        }}
        onClick={() => navigate('/cart')}
      >
        Cart
      </button>
    </div>
  );
}

function ProductQuantity({ product, onAdd }) {
  const [quantity, setQuantity] = useState(0);

  return (
    <div>
      <button onClick={() => setQuantity((q) => q + 1)}>+</button>
      <h3>{quantity}</h3>
      <button onClick={() => setQuantity((q) => Math.max(q - 1, 0))}>-</button>
      <br />
      <button onClick={() => onAdd(product, quantity)}>Add to Cart</button>
    </div>
  );
}

export default Home;
