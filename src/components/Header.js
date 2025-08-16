import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="search-bar">
        <input type="text" placeholder="Search here" />
        <span className="search-icon">🔍</span>
      </div>
      <div className="header-right">
        <div className="notifications">
          <span className="notification-icon">🔔</span>
        </div>
        <div className="settings-icon">
          <span>⚙️</span>
        </div>
        <div className="user-info">
          <div className="user-avatar">👩‍🏫</div>
          <div className="user-details">
            <span className="user-name">Sherry Wolf</span>
            <span className="user-role">Tutor</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
