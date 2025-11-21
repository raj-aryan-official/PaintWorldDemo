import React from 'react';
import '../styles/LoadingSkeleton.css';

export const LoadingSkeleton = ({ count = 12 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-lg overflow-hidden shadow-md bg-gray-200 h-32 animate-pulse" />
      ))}
    </>
  );
};
