import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '../hooks/useToast';
import { Toast } from '../components/Toast';
import '../styles/Checkout.css';

export const Checkout = ({ cartItems = [] }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toasts, addToast, removeToast } = useToast();
  
  const items = location.state?.cartItems || cartItems;
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    cardNumber: '4111111111111111',
    cardExpiry: '12/25',
    cardCvc: '123',
  });
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = items.reduce((sum, item) => {
    const price = item.basePrice || item.price || 0;
    const quantity = item.quantity || 1;
    return sum + (price * quantity);
  }, 0);

  const tax = total * 0.1;
  const finalTotal = total + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.address) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    setLoading(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create mock order
      const order = {
        id: `ORD-${Date.now()}`,
        items: items,
        total: finalTotal,
        customer: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          address: `${formData.address}, ${formData.city}`,
        },
        status: 'confirmed',
        date: new Date().toLocaleDateString(),
      };

      // Save to localStorage for OrderHistory
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));

      addToast('Order placed successfully!', 'success');
      setOrderPlaced(true);

      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (error) {
      addToast('Failed to place order. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add items before checkout</p>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/products')}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <Toast toasts={toasts} onRemove={removeToast} />

      <div className="checkout-container">
        {/* Left: Form */}
        <div className="checkout-form-section">
          <h1>Checkout</h1>

          {orderPlaced ? (
            <div className="order-success">
              <div className="success-icon">✓</div>
              <h2>Order Placed Successfully!</h2>
              <p>Thank you for your purchase. You will receive a confirmation email shortly.</p>
              <p style={{ fontSize: '12px', color: '#999', marginTop: '20px' }}>
                Redirecting to orders page...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="checkout-form">
              {/* Billing Information */}
              <section className="form-section">
                <h3>Billing Information</h3>
                <div className="form-row">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </section>

              {/* Shipping Address */}
              <section className="form-section">
                <h3>Shipping Address</h3>

                <input
                  type="text"
                  name="address"
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                />

                <div className="form-row">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal Code"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </section>

              {/* Payment Information */}
              <section className="form-section">
                <h3>Payment Information</h3>

                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  disabled
                  className="form-input"
                  title="Test card: 4111111111111111"
                />

                <div className="form-row">
                  <input
                    type="text"
                    name="cardExpiry"
                    placeholder="MM/YY"
                    value={formData.cardExpiry}
                    onChange={handleInputChange}
                    disabled
                    className="form-input"
                  />
                  <input
                    type="text"
                    name="cardCvc"
                    placeholder="CVC"
                    value={formData.cardCvc}
                    onChange={handleInputChange}
                    disabled
                    className="form-input"
                  />
                </div>

                <p className="test-card-notice">
                  🧪 Test Mode: Using test card 4111111111111111. In production, real card processing would occur here.
                </p>
              </section>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-large"
              >
                {loading ? 'Processing...' : `Pay $${finalTotal.toFixed(2)}`}
              </button>
            </form>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="checkout-summary-section">
          <h3>Order Summary</h3>

          <div className="summary-items">
            {items.map((item) => {
              const price = item.basePrice || item.price || 0;
              const quantity = item.quantity || 1;
              return (
                <div key={item._id} className="summary-item">
                  <div className="item-info">
                    <p className="item-name">{item.title || item.name}</p>
                    <p className="item-qty">Qty: {quantity}</p>
                  </div>
                  <p className="item-price">${(price * quantity).toFixed(2)}</p>
                </div>
              );
            })}
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="summary-info">
            <p>✓ Free shipping on all orders</p>
            <p>✓ 30-day money-back guarantee</p>
            <p>✓ 24/7 customer support</p>
          </div>
        </div>
      </div>
    </div>
  );
};
