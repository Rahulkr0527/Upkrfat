import React from 'react';
import './ReferEarn.css';

const ReferEarn = () => {
  return (
    <div className="refer-earn">
      <div className="refer-header-image">
        <div className="placeholder-image">
          👩‍💼📱
        </div>
      </div>
      <div className="refer-content">
        <div className="refer-text">
          <h2>Refer and Earn</h2>
          <p>Invite friends and earn exclusive rewards for every successful referral</p>
          <button className="refer-btn">
            Refer Now →
          </button>
        </div>
        <div className="refer-image">
          <div className="refer-icon">🎁💰</div>
        </div>
      </div>
    </div>
  );
};

export default ReferEarn;
