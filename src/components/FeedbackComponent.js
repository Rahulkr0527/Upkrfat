import React from 'react';
import './FeedbackComponent.css';

const FeedbackComponent = () => {
  return (
    <div className="feedback-component">
      <h3>Feedback Pending</h3>
      <div className="feedback-chart">
        <div className="feedback-value">12</div>
        <div className="feedback-label">Feedback Pending</div>
      </div>
      <button className="feedback-btn">Give Feedback →</button>
    </div>
  );
};

export default FeedbackComponent;
