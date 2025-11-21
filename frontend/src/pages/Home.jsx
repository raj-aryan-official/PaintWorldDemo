import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

// Hardcoded color data for MVP
const MOCK_COLORS = [
  { _id: '1', name: 'Soft Red', hex: '#E74C3C', family: 'Red' },
  { _id: '2', name: 'Deep Orange', hex: '#E67E22', family: 'Orange' },
  { _id: '3', name: 'Golden Yellow', hex: '#F1C40F', family: 'Yellow' },
  { _id: '4', name: 'Fresh Green', hex: '#27AE60', family: 'Green' },
  { _id: '5', name: 'Ocean Blue', hex: '#3498DB', family: 'Blue' },
  { _id: '6', name: 'Purple Dream', hex: '#9575CD', family: 'Purple' },
  { _id: '7', name: 'Pink Blossom', hex: '#E91E63', family: 'Pink' },
  { _id: '8', name: 'Charcoal Gray', hex: '#34495E', family: 'Gray' },
];

const MOCK_PRODUCTS = [
  { _id: '1', title: 'Premium Matte Paint', brand: 'PaintWorld Pro', basePrice: 89.99, description: 'Ultra-smooth matte finish for interior walls' },
  { _id: '2', title: 'Glossy Exterior', brand: 'PaintWorld Plus', basePrice: 119.99, description: 'Weather-resistant glossy finish for outdoor surfaces' },
  { _id: '3', title: 'Satin Interior', brand: 'PaintWorld', basePrice: 79.99, description: 'Beautiful satin finish for modern interiors' },
  { _id: '4', title: 'Wood Stain Pro', brand: 'PaintWorld Wood', basePrice: 69.99, description: 'Professional wood stain for furniture and floors' },
  { _id: '5', title: 'Primer Base', brand: 'PaintWorld Base', basePrice: 39.99, description: 'Essential primer for all paint types' },
  { _id: '6', title: 'Eco Paint Green', brand: 'PaintWorld Eco', basePrice: 99.99, description: 'Eco-friendly, low-VOC paint for health-conscious homes' },
  { _id: '7', title: 'Anti-Bacterial Paint', brand: 'PaintWorld Health', basePrice: 129.99, description: 'Medical-grade antibacterial coating' },
  { _id: '8', title: 'Thermal Insulating', brand: 'PaintWorld Tech', basePrice: 149.99, description: 'Innovative thermal-regulating paint technology' },
];

export const Home = () => {
  const [colors] = useState(MOCK_COLORS);
  const [products] = useState(MOCK_PRODUCTS);
  const [loading] = useState(false);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Transform Your Space with Color</h1>
          <p className="hero-subtitle">Discover 10,000+ premium paint colors and design solutions</p>
          <div className="hero-buttons">
            <Link to="/colors" className="btn btn-primary btn-large">
              Explore Colors
            </Link>
            <Link to="/visualizer" className="btn btn-secondary btn-large">
              Try Visualizer
            </Link>
          </div>
        </div>
        <div className="hero-background">
          <div className="gradient-blob blob-1"></div>
          <div className="gradient-blob blob-2"></div>
          <div className="gradient-blob blob-3"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>10,000+ Colors</h3>
            <p>Discover our extensive palette of premium paint colors</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Design Packs</h3>
            <p>Curated color collections by expert designers</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🖼️</div>
            <h3>Visualizer</h3>
            <p>See colors in your space before you buy</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Free delivery on orders above $50</p>
          </div>
        </div>
      </section>

      {/* Featured Colors */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Colors</h2>
          <Link to="/colors" className="view-all-link">View All Colors →</Link>
        </div>
        
        {loading ? (
          <div className="loading-grid">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="color-card-skeleton"></div>
            ))}
          </div>
        ) : (
          <div className="colors-grid">
            {colors.map((color) => (
              <div key={color._id} className="color-card-home">
                <div className="color-swatch" style={{ backgroundColor: color.hex }}></div>
                <div className="color-info">
                  <h4>{color.name}</h4>
                  <p className="color-family">{color.family}</p>
                  <p className="color-hex">{color.hex}</p>
                  <button className="btn btn-small">View Details</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Our Products</h2>
          <Link to="/products" className="view-all-link">View All Products →</Link>
        </div>

        {loading ? (
          <div className="loading-grid">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="product-card-skeleton"></div>
            ))}
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product._id} className="product-card-home">
                <div className="product-image-placeholder">
                  <span>🎨</span>
                </div>
                <div className="product-info">
                  <h4>{product.title}</h4>
                  <p className="product-brand">{product.brand}</p>
                  <p className="product-description">{product.description}</p>
                  <div className="product-price">
                    <span className="price">${product.basePrice}</span>
                    {product.discount && (
                      <span className="discount">-{product.discount}%</span>
                    )}
                  </div>
                  <button className="btn btn-primary btn-small">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Need Expert Help?</h2>
          <p>Get personalized color recommendations from our experts</p>
          <button className="btn btn-primary btn-large">Schedule Consultation</button>
        </div>
      </section>
    </div>
  );
};
