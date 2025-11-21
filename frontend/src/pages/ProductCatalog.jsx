import React, { useState, useMemo } from 'react';
import '../styles/ProductCatalog.css';

// Hardcoded products for MVP
const MOCK_PRODUCTS = [
  { _id: '1', title: 'Premium Matte Paint', brand: 'PaintWorld Pro', basePrice: 89.99, rating: 4.8, description: 'Ultra-smooth matte finish for interior walls' },
  { _id: '2', title: 'Glossy Exterior', brand: 'PaintWorld Plus', basePrice: 119.99, rating: 4.6, description: 'Weather-resistant glossy finish for outdoor surfaces' },
  { _id: '3', title: 'Satin Interior', brand: 'PaintWorld', basePrice: 79.99, rating: 4.5, description: 'Beautiful satin finish for modern interiors' },
  { _id: '4', title: 'Wood Stain Pro', brand: 'PaintWorld Wood', basePrice: 69.99, rating: 4.7, description: 'Professional wood stain for furniture and floors' },
  { _id: '5', title: 'Primer Base', brand: 'PaintWorld Base', basePrice: 39.99, rating: 4.3, description: 'Essential primer for all paint types' },
  { _id: '6', title: 'Eco Paint Green', brand: 'PaintWorld Eco', basePrice: 99.99, rating: 4.9, description: 'Eco-friendly, low-VOC paint for health-conscious homes' },
  { _id: '7', title: 'Anti-Bacterial Paint', brand: 'PaintWorld Health', basePrice: 129.99, rating: 4.4, description: 'Medical-grade antibacterial coating' },
  { _id: '8', title: 'Thermal Insulating', brand: 'PaintWorld Tech', basePrice: 149.99, rating: 4.8, description: 'Innovative thermal-regulating paint technology' },
  { _id: '9', title: 'Metallic Finish', brand: 'PaintWorld Pro', basePrice: 109.99, rating: 4.6, description: 'Stunning metallic effects for accent walls' },
  { _id: '10', title: 'Textured Coating', brand: 'PaintWorld Plus', basePrice: 95.99, rating: 4.5, description: 'Creates beautiful texture and depth' },
  { _id: '11', title: 'Ceramic Paint', brand: 'PaintWorld Tech', basePrice: 139.99, rating: 4.9, description: 'Advanced ceramic technology for durability' },
  { _id: '12', title: 'Quick-Dry Formula', brand: 'PaintWorld', basePrice: 84.99, rating: 4.7, description: 'Fast-drying formula for quick projects' },
];

export const ProductCatalog = ({ onAddToCart }) => {
  const [products] = useState(MOCK_PRODUCTS);
  const [filters, setFilters] = useState({
    brand: '',
    priceRange: 'all',
    rating: 'all',
  });
  const [sortBy, setSortBy] = useState('popularity');

  const brands = useMemo(() => {
    return [...new Set(products.map(p => p.brand))];
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Brand filter
    if (filters.brand) {
      result = result.filter(p => p.brand === filters.brand);
    }

    // Price filter
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      result = result.filter(p => p.basePrice >= min && p.basePrice <= max);
    }

    // Rating filter
    if (filters.rating !== 'all') {
      const minRating = Number(filters.rating);
      result = result.filter(p => p.rating >= minRating);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-high':
        result.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.reverse();
        break;
      default:
        // popularity (default order)
        break;
    }

    return result;
  }, [products, filters, sortBy]);

  return (
    <div className="product-catalog">
      <div className="catalog-header">
        <h1>Paint Products</h1>
        <p>Discover our complete range of premium paint products</p>
      </div>

      <div className="catalog-container">
        {/* Sidebar Filters */}
        <aside className="catalog-sidebar">
          <div className="filter-section">
            <h3>Filters</h3>
            
            {/* Brand Filter */}
            <div className="filter-group">
              <label className="filter-title">Brand</label>
              {brands.map((brand) => (
                <label key={brand} className="filter-checkbox">
                  <input
                    type="checkbox"
                    checked={filters.brand === brand}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        brand: e.target.checked ? brand : '',
                      })
                    }
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>

            {/* Price Filter */}
            <div className="filter-group">
              <label className="filter-title">Price Range</label>
              {[
                { id: 'all', label: 'All Prices', range: 'all' },
                { id: 'budget', label: 'Under $50', range: '0-50' },
                { id: 'mid', label: '$50 - $100', range: '50-100' },
                { id: 'premium', label: 'Over $100', range: '100-200' },
              ].map((range) => (
                <label key={range.id} className="filter-radio">
                  <input
                    type="radio"
                    name="price"
                    value={range.range}
                    checked={filters.priceRange === range.range}
                    onChange={(e) =>
                      setFilters({ ...filters, priceRange: e.target.value })
                    }
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>

            {/* Rating Filter */}
            <div className="filter-group">
              <label className="filter-title">Rating</label>
              {[
                { id: 'all', label: 'All Ratings', stars: 0 },
                { id: '4', label: '★★★★ & up', stars: 4 },
                { id: '3', label: '★★★ & up', stars: 3 },
              ].map((rating) => (
                <label key={rating.id} className="filter-radio">
                  <input
                    type="radio"
                    name="rating"
                    value={rating.id}
                    checked={filters.rating === rating.id}
                    onChange={(e) =>
                      setFilters({ ...filters, rating: e.target.value })
                    }
                  />
                  <span>{rating.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="catalog-main">
          {/* Sort Controls */}
          <div className="catalog-controls">
            <div className="sort-control">
              <label>Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="popularity">Most Popular</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            <div className="result-count">
              Showing {filteredProducts.length} products
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-grid-catalog">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div key={product._id} className="product-card-catalog">
                  <div className="product-image-catalog">
                    <span>🎨</span>
                  </div>
                  <div className="product-content">
                    <h3>{product.title}</h3>
                    <p className="product-brand-catalog">{product.brand}</p>
                    <p className="product-desc">{product.description}</p>
                    <div className="product-rating">
                      <span className="stars">{'★'.repeat(Math.floor(product.rating))}☆</span>
                      <span className="rating-count">({product.rating})</span>
                    </div>
                    <div className="product-footer">
                      <div className="product-price-catalog">
                        <span className="price">${product.basePrice}</span>
                      </div>
                      <button
                        className="btn btn-primary btn-small"
                        onClick={() => onAddToCart && onAddToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: '#666' }}>
                <p>No products found matching your filters.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
