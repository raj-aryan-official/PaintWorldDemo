import React, { useState, useEffect } from 'react';
import '../styles/OrderHistory.css';

export const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    // Load orders from localStorage
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    // Add default demo orders if none exist
    if (savedOrders.length === 0) {
      const demoOrders = [
        {
          id: 'ORD-1701234567890',
          orderNumber: 'PW-2025-001',
          date: '2025-11-20',
          total: 245.99,
          status: 'delivered',
          items: [
            { title: 'Premium Matte Paint', quantity: 2, basePrice: 89.99 },
            { title: 'Professional Brush Set', quantity: 1, basePrice: 35.99 },
          ],
          customer: {
            name: 'John Doe',
            email: 'john@example.com',
            address: '123 Paint Street, Color City',
          },
        },
        {
          id: 'ORD-1700123456789',
          orderNumber: 'PW-2025-002',
          date: '2025-11-15',
          total: 156.50,
          status: 'processing',
          items: [
            { title: 'Satin Finish Paint', quantity: 1, basePrice: 120.00 },
            { title: 'Primer', quantity: 1, basePrice: 36.50 },
          ],
          customer: {
            name: 'John Doe',
            email: 'john@example.com',
            address: '123 Paint Street, Color City',
          },
        },
      ];
      setOrders(demoOrders);
    } else {
      setOrders(savedOrders);
    }
  }, []);

  const statusConfig = {
    pending: { label: 'Pending', color: '#FFE082' },
    processing: { label: 'Processing', color: '#90CAF9' },
    shipped: { label: 'Shipped', color: '#81C784' },
    delivered: { label: 'Delivered', color: '#A5D6A7' },
    cancelled: { label: 'Cancelled', color: '#EF9A9A' },
  };

  return (
    <div className="order-history">
      <div className="order-header">
        <h1>Order History</h1>
        <p>Track and manage all your orders</p>
      </div>

      <div className="order-container">
        {orders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <p>No orders yet</p>
            <a href="/products" className="btn btn-primary">
              Start Shopping
            </a>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id || order._id} className="order-card">
                <div className="order-header-row">
                  <div className="order-info">
                    <h3>{order.orderNumber || `ORD-${order.id || order._id}`}</h3>
                    <p className="order-date">
                      {new Date(order.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="order-status">
                    <span
                      className="status-badge"
                      style={{ backgroundColor: statusConfig[order.status || 'pending'].color }}
                    >
                      {statusConfig[order.status || 'pending'].label}
                    </span>
                  </div>
                  <div className="order-total">
                    <p className="total-label">Total</p>
                    <p className="total-amount">${order.total.toFixed(2)}</p>
                  </div>
                  <button
                    className="expand-btn"
                    onClick={() =>
                      setExpandedOrder(
                        expandedOrder === order.id || expandedOrder === order._id ? null : order.id || order._id
                      )
                    }
                  >
                    {expandedOrder === order.id || expandedOrder === order._id ? '▲' : '▼'}
                  </button>
                </div>

                {(expandedOrder === order.id || expandedOrder === order._id) && (
                  <div className="order-details">
                    <div className="order-items">
                      <h4>Order Items</h4>
                      {order.items.map((item, idx) => (
                        <div key={idx} className="item-row">
                          <span className="item-name">{item.title || item.name}</span>
                          <span className="item-qty">x{item.quantity}</span>
                          <span className="item-price">${(item.basePrice || item.price).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="order-timeline">
                      <h4>Tracking Timeline</h4>
                      <div className="timeline">
                        <div className={`timeline-item ${order.status !== 'pending' ? 'completed' : ''}`}>
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <p className="timeline-label">Order Placed</p>
                            <p className="timeline-date">{order.date}</p>
                          </div>
                        </div>
                        <div className={`timeline-item ${['processing', 'shipped', 'delivered', 'confirmed'].includes(order.status) ? 'completed' : ''}`}>
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <p className="timeline-label">Processing</p>
                          </div>
                        </div>
                        <div className={`timeline-item ${['shipped', 'delivered'].includes(order.status) ? 'completed' : ''}`}>
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <p className="timeline-label">Shipped</p>
                          </div>
                        </div>
                        <div className={`timeline-item ${order.status === 'delivered' ? 'completed' : ''}`}>
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <p className="timeline-label">Delivered</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="order-actions">
                      <button className="btn btn-secondary btn-small">Track Shipment</button>
                      <button className="btn btn-secondary btn-small">Download Invoice</button>
                      {order.status === 'delivered' && (
                        <button className="btn btn-secondary btn-small">Leave Review</button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
