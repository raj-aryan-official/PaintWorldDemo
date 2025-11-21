import React, { useState, useMemo } from 'react';
import { ColorCard } from '../components/ColorCard';
import { useToast } from '../hooks/useToast';
import { Toast } from '../components/Toast';
import '../styles/ColorUniverse.css';

// Comprehensive hardcoded color palette for MVP
const ALL_COLORS = [
  { _id: '1', name: 'Crimson Red', hex: '#DC143C', family: 'Red' },
  { _id: '2', name: 'Soft Coral', hex: '#FF7F50', family: 'Red' },
  { _id: '3', name: 'Deep Scarlet', hex: '#8B0000', family: 'Red' },
  { _id: '4', name: 'Burnt Orange', hex: '#CC5500', family: 'Orange' },
  { _id: '5', name: 'Bright Orange', hex: '#FF8C00', family: 'Orange' },
  { _id: '6', name: 'Peach', hex: '#FFCB69', family: 'Orange' },
  { _id: '7', name: 'Sunny Yellow', hex: '#FFD700', family: 'Yellow' },
  { _id: '8', name: 'Pale Lemon', hex: '#FFFACD', family: 'Yellow' },
  { _id: '9', name: 'Golden', hex: '#FFB90F', family: 'Yellow' },
  { _id: '10', name: 'Forest Green', hex: '#228B22', family: 'Green' },
  { _id: '11', name: 'Lime Green', hex: '#32CD32', family: 'Green' },
  { _id: '12', name: 'Sage', hex: '#9DC183', family: 'Green' },
  { _id: '13', name: 'Sky Blue', hex: '#87CEEB', family: 'Blue' },
  { _id: '14', name: 'Deep Blue', hex: '#00008B', family: 'Blue' },
  { _id: '15', name: 'Navy', hex: '#000080', family: 'Blue' },
  { _id: '16', name: 'Indigo', hex: '#4B0082', family: 'Indigo' },
  { _id: '17', name: 'Dark Violet', hex: '#9400D3', family: 'Indigo' },
  { _id: '18', name: 'Lavender', hex: '#E6E6FA', family: 'Indigo' },
  { _id: '19', name: 'Magenta', hex: '#FF00FF', family: 'Purple' },
  { _id: '20', name: 'Orchid', hex: '#DA70D6', family: 'Purple' },
  { _id: '21', name: 'Plum', hex: '#DDA0DD', family: 'Purple' },
  { _id: '22', name: 'Pink', hex: '#FFC0CB', family: 'Pink' },
  { _id: '23', name: 'Hot Pink', hex: '#FF69B4', family: 'Pink' },
  { _id: '24', name: 'Rose', hex: '#FF007F', family: 'Pink' },
  { _id: '25', name: 'Brown', hex: '#8B4513', family: 'Brown' },
  { _id: '26', name: 'Tan', hex: '#D2B48C', family: 'Brown' },
  { _id: '27', name: 'Chocolate', hex: '#D2691E', family: 'Brown' },
  { _id: '28', name: 'White', hex: '#FFFFFF', family: 'Gray' },
  { _id: '29', name: 'Light Gray', hex: '#D3D3D3', family: 'Gray' },
  { _id: '30', name: 'Gray', hex: '#808080', family: 'Gray' },
  { _id: '31', name: 'Dark Gray', hex: '#A9A9A9', family: 'Gray' },
  { _id: '32', name: 'Black', hex: '#000000', family: 'Gray' },
  { _id: '33', name: 'Teal', hex: '#008080', family: 'Cyan' },
  { _id: '34', name: 'Turquoise', hex: '#40E0D0', family: 'Cyan' },
  { _id: '35', name: 'Aqua', hex: '#00FFFF', family: 'Cyan' },
  { _id: '36', name: 'Maroon', hex: '#800000', family: 'Red' },
  { _id: '37', name: 'Olive', hex: '#808000', family: 'Green' },
  { _id: '38', name: 'Purple', hex: '#800080', family: 'Purple' },
  { _id: '39', name: 'Slate Blue', hex: '#6A5ACD', family: 'Blue' },
  { _id: '40', name: 'Steel Blue', hex: '#4682B4', family: 'Blue' },
  { _id: '41', name: 'Coral', hex: '#FF7F50', family: 'Red' },
  { _id: '42', name: 'Salmon', hex: '#FA8072', family: 'Pink' },
  { _id: '43', name: 'Khaki', hex: '#F0E68C', family: 'Yellow' },
  { _id: '44', name: 'Mint', hex: '#98FF98', family: 'Green' },
  { _id: '45', name: 'Cyan', hex: '#00FFFF', family: 'Cyan' },
  { _id: '46', name: 'Azure', hex: '#007FFF', family: 'Blue' },
  { _id: '47', name: 'Sienna', hex: '#A0522D', family: 'Brown' },
  { _id: '48', name: 'Beige', hex: '#F5F5DC', family: 'Gray' },
  { _id: '49', name: 'Ivory', hex: '#FFFFF0', family: 'Gray' },
  { _id: '50', name: 'Cream', hex: '#FFFDD0', family: 'Yellow' },
];

export const ColorUniverse = () => {
  const { toasts, addToast, removeToast } = useToast();
  const [selectedFamily, setSelectedFamily] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const colorsPerPage = 12;

  // Get unique families from all colors
  const families = useMemo(() => {
    return [...new Set(ALL_COLORS.map(c => c.family))].sort();
  }, []);

  // Filter colors based on search and family
  const filteredColors = useMemo(() => {
    return ALL_COLORS.filter(color => {
      const matchesSearch = color.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           color.hex.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFamily = !selectedFamily || color.family === selectedFamily;
      return matchesSearch && matchesFamily;
    });
  }, [searchTerm, selectedFamily]);

  // Pagination
  const totalPages = Math.ceil(filteredColors.length / colorsPerPage);
  const displayColors = filteredColors.slice(
    (currentPage - 1) * colorsPerPage,
    currentPage * colorsPerPage
  );

  const handleFamilySelect = (family) => {
    setSelectedFamily(family === selectedFamily ? null : family);
    setCurrentPage(1);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCopy = (hex) => {
    addToast(`Copied ${hex} to clipboard!`, 'success', 2000);
  };

  return (
    <div className="color-universe-page">
      <Toast toasts={toasts} onRemove={removeToast} />

      {/* Header */}
      <div className="color-universe-header">
        <div className="color-universe-header-content">
          <h1 className="color-universe-title">🎨 Color Universe</h1>
          <p className="color-universe-subtitle">Explore 50+ premium paint colors. Click any color to add to cart.</p>
        </div>
      </div>

      {/* Controls */}
      <div className="color-universe-controls">
        {/* Search */}
        <div className="color-search-box">
          <input
            type="text"
            placeholder="Search colors (e.g., 'ocean', 'sunset')..."
            value={searchTerm}
            onChange={handleSearch}
            className="color-search-input"
          />
        </div>

        {/* Family filters */}
        <div className="color-family-filters">
          <button
            onClick={() => {
              setSelectedFamily(null);
              setCurrentPage(1);
            }}
            className={`filter-btn ${!selectedFamily ? 'active' : ''}`}
          >
            All Colors ({filteredColors.length})
          </button>
          {families.map((family) => (
            <button
              key={family}
              onClick={() => handleFamilySelect(family)}
              className={`filter-btn ${selectedFamily === family ? 'active' : ''}`}
            >
              {family} ({ALL_COLORS.filter(c => c.family === family).length})
            </button>
          ))}
        </div>

        {/* Color count */}
        <div className="color-count-info">
          Showing {displayColors.length} of {filteredColors.length} colors
        </div>
      </div>

      {/* Color grid */}
      <div className="color-universe-grid-container">
        {displayColors.length > 0 ? (
          <>
            <div className="color-universe-grid">
              {displayColors.map((color) => (
                <ColorCard key={color._id} color={color} onCopy={handleCopy} />
              ))}
            </div>

            {/* Pagination */}
            <div className="color-universe-pagination">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                ← Previous
              </button>

              <span className="pagination-text">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                className="pagination-btn"
              >
                Next →
              </button>
            </div>
          </>
        ) : (
          <div className="no-colors-message">
            <p>No colors found. Try a different search!</p>
          </div>
        )}
      </div>
    </div>
  );
};
