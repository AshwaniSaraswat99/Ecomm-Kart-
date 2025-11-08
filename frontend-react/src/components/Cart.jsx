import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch cart items
  useEffect(() => {
    const getCart = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/cart/");
        setCartItems(response.data.cartItems);
        setTotal(response.data.total);
      } catch (error) {
        console.log("Error fetching cart", error);
      } finally {
        setLoading(false);
      }
    };

    getCart();
  }, []);
  const removeItem = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/cart/${id}/`);
      const updatedCart = cartItems.filter((item) => item.id !== id);
      setCartItems(updatedCart);

      let newTotal = 0;
      updatedCart.forEach((item) => {
        newTotal += item.price * item.qty;
      });
      setTotal(newTotal);

    } catch (error) {
      console.log("Remove failed");
    }
  };

  if (loading) return <div className="container mt-5">Loading cart...</div>;

  return (
    <div className="container mt-5">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cartItems.map((item) => (
              <li key={item.id} className="list-group-item d-flex justify-content-between">
                <span>{item.name} - ₹{item.price} x {item.qty}</span>
                <button className="btn btn-danger btn-sm" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <h4>Total: ₹{total}</h4>
        </>
      )}
    </div>
  );
};

export default Cart;
