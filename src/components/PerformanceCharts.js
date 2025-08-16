import React from 'react';
import './PerformanceCharts.css';

const PerformanceCharts = () => {
  return (
    <div className="performance-charts">
      <div className="chart-section">
        <h3>Overall Course Performance</h3>
        <div className="circular-chart course-performance">
          <div className="chart-value">
            <span className="score">7.6</span>
            <span className="max">/10</span>
          </div>
        </div>
      </div>
      
      <div className="chart-section">
        <h3>Overall Student Performance</h3>
        <div className="circular-chart student-performance">
          <div className="chart-value">
            <span className="score">6.6</span>
            <span className="max">/10</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;
