import React from 'react';
import '../styles/ColorCard.css';

export const ColorCard = ({ color, onCopy }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(color.hex);
    onCopy(color.hex);
  };

  return (
    <div className="group relative rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer h-32">
      {/* Color swatch */}
      <div
        className="w-full h-full"
        style={{ backgroundColor: color.hex }}
      ></div>

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex flex-col items-center justify-center">
        <div className="text-white opacity-0 group-hover:opacity-100 transition-all text-center p-2">
          <p className="font-semibold text-sm truncate">{color.name}</p>
          <p className="text-xs font-mono">{color.hex}</p>
          <button
            onClick={handleCopy}
            className="mt-2 px-3 py-1 bg-white text-black text-xs rounded font-semibold hover:bg-gray-200 transition"
          >
            Copy
          </button>
        </div>
      </div>

      {/* Bottom info (visible always) */}
      <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-95 p-2 transform translate-y-0 group-hover:translate-y-0">
        <p className="text-xs font-semibold truncate">{color.name}</p>
      </div>
    </div>
  );
};
