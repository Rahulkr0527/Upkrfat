import React from 'react';
import './ProfileCard.css';

const ProfileCard = () => {
  return (
    <div className="profile-card">
      <div className="profile-header">
        <h3>Profile</h3>
      </div>
      <div className="profile-content">
        <div className="profile-image-container">
          <div className="profile-image-fallback">👩‍🏫</div>
          <div className="online-indicator"></div>
        </div>
        <h2 className="profile-name">Sherry Wolf</h2>
        <p className="profile-title">Piano Tutor</p>
        
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-icon">👥</span>
            <span className="stat-label">Students</span>
            <span className="stat-value">30</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">📚</span>
            <span className="stat-label">Course</span>
            <span className="stat-value">6</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🏆</span>
            <span className="stat-label">Reward</span>
            <span className="stat-value">3</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
