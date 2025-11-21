import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navigation.css';

export const Navigation = ({ cartCount, onCartClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCategories, setShowCategories] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { name: 'Interior Paint', icon: '🏠' },
    { name: 'Exterior Paint', icon: '🏢' },
    { name: 'Wood Coatings', icon: '🪵' },
    { name: 'Design Packs', icon: '🎨' },
    { name: 'Consultation', icon: '💬' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/colors?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🎨</span>
          <span className="logo-text">PaintWorld</span>
        </Link>

        {/* Desktop Menu */}
        <div className="nav-menu">
          <Link to="/" className="nav-link">Home</Link>
          
          {/* Categories Dropdown */}
          <div className="nav-dropdown">
            <button 
              className="nav-link dropdown-toggle"
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              Categories <span className="dropdown-arrow">▼</span>
            </button>
            {showCategories && (
              <div 
                className="dropdown-menu"
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => setShowCategories(false)}
              >
                {categories.map((cat) => (
                  <Link key={cat.name} to={`/colors?category=${cat.name}`} className="dropdown-item">
                    <span className="dropdown-icon">{cat.icon}</span>
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/colors" className="nav-link">Colors</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/visualizer" className="nav-link">Visualizer</Link>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search colors, products..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">🔍</button>
        </form>

        {/* Right Menu */}
        <div className="nav-right">
          <Link to="/account" className="nav-link icon-link" title="Account">
            👤
          </Link>
          <button 
            className="cart-btn"
            onClick={onCartClick}
            title="Shopping Cart"
          >
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
};
