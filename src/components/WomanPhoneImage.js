import React from 'react';

const WomanPhoneImage = () => {
  return (
    <svg width="280" height="120" viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="280" height="120" fill="url(#gradient)" rx="8"/>
      {/* Placeholder for the woman with phone image */}
      <circle cx="140" cy="60" r="30" fill="rgba(255,255,255,0.2)"/>
      <text x="140" y="65" textAnchor="middle" fill="white" fontSize="12">Woman with Phone</text>
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700"/>
          <stop offset="100%" stopColor="#FFA500"/>
        </linearGradient>
      </defs>
    </svg>
  );
};

export default WomanPhoneImage;
