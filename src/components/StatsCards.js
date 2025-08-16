import React from 'react';
import './StatsCards.css';

const StatsCards = () => {
  const stats = [
    {
      value: '30',
      label: 'Total Active Students',
      subValue: '80%',
      subLabel: 'Tutor CSAT Score'
    },
    {
      value: '30',
      label: 'Total Active Students', 
      subValue: '80%',
      subLabel: 'Tutor CSAT Score'
    }
  ];

  const completionStats = [
    {
      value: '15%',
      label: 'Assignment Completion Rate'
    },
    {
      value: '15%',
      label: 'Assignment Completion Rate'
    }
  ];

  return (
    <div className="stats-cards">
      <div className="stats-row">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-main">
              <h2 className="stat-value">{stat.value}</h2>
              <p className="stat-label">{stat.label}</p>
            </div>
            <div className="stat-sub">
              <h3 className="stat-sub-value">{stat.subValue}</h3>
              <p className="stat-sub-label">{stat.subLabel}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="stats-row">
        {completionStats.map((stat, index) => (
          <div key={index} className="stat-card completion">
            <h2 className="stat-value">{stat.value}</h2>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCards;
