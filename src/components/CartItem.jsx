import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/CartSlice";

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCheckoutMessage, setShowCheckoutMessage] = useState(false);

  // Calculate total cart amount
  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  };

  // Calculate individual item total
  const calculateItemTotal = (price, quantity) => {
    return price * quantity;
  };

  // Increase quantity handler
  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };

  // Decrease quantity handler
  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  // Remove item handler
  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  // Checkout handler
  const handleCheckout = () => {
    setShowCheckoutMessage(true);
    setTimeout(() => {
      setShowCheckoutMessage(false);
    }, 3000);
  };

  return (
    <div className="cart-container">
      <h1>🛒 Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some beautiful plants to your cart!</p>
          <Link to="/products" className="continue-shopping-btn">
            Browse Plants
          </Link>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                {/* Thumbnail */}
                <img src={item.image} alt={item.name} />

                {/* Item Details */}
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Unit Price: ${item.price}</p>
                </div>

                {/* Quantity Controls */}
                <div className="quantity-controls">
                  <button onClick={() => handleDecrease(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrease(item.id)}>+</button>
                </div>

                {/* Item Total */}
                <div className="item-total">
                  ${calculateItemTotal(item.price, item.quantity)}
                </div>

                {/* Delete Button */}
                <button
                  className="delete-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            {/* Total Amount */}
            <div className="cart-total">
              <h2>Total Amount: ${calculateTotalAmount()}</h2>
            </div>

            {/* Checkout Message */}
            {showCheckoutMessage && (
              <div className="checkout-message">
                🚧 Coming Soon! Checkout feature will be available shortly.
              </div>
            )}

            {/* Buttons */}
            <div className="cart-buttons">
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>

              <Link to="/products" className="continue-shopping-btn">
                Continue Shopping
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartItem;
