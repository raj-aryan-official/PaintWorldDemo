import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CartDrawer.css';

export const CartDrawer = ({ isOpen, onClose, items = [], onCheckout, onRemove, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => {
    const price = item.basePrice || item.price || 0;
    const quantity = item.quantity || 1;
    return sum + (price * quantity);
  }, 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="cart-overlay" onClick={onClose}></div>}

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="cart-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="empty-icon">🛒</div>
            <p>Your cart is empty</p>
            <Link to="/products" className="btn btn-primary" onClick={onClose}>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => {
                const price = item.basePrice || item.price || 0;
                const quantity = item.quantity || 1;
                return (
                  <div key={item._id} className="cart-item">
                    <div className="item-image">
                      {item.hex ? (
                        <div 
                          className="color-preview"
                          style={{ backgroundColor: item.hex }}
                        ></div>
                      ) : (
                        <span>🎨</span>
                      )}
                    </div>
                    <div className="item-details">
                      <h4>{item.title || item.name}</h4>
                      <p className="item-price">${price.toFixed(2)}</p>
                      <div className="item-quantity">
                        <button 
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item._id, quantity - 1)}
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button 
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item._id, quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="item-total">
                      <p>${(price * quantity).toFixed(2)}</p>
                      <button 
                        className="remove-btn"
                        onClick={() => onRemove(item._id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className="shipping-free">FREE</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>${(total * 0.1).toFixed(2)}</span>
              </div>
              <div className="summary-row total-row">
                <span>Total</span>
                <span>${(total * 1.1).toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="cart-actions">
              <button className="btn btn-primary btn-full" onClick={onCheckout}>
                Proceed to Checkout
              </button>
              <button className="btn btn-secondary btn-full" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};
