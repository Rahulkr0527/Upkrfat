import React from 'react';
import Header from './Header';
import ProfileCard from './ProfileCard';
import StatsCards from './StatsCards';
import UpcomingLessons from './UpcomingLessons';
import PerformanceCharts from './PerformanceCharts';
import ReferEarn from './ReferEarn';
import FeedbackComponent from './FeedbackComponent';
import './MainContent.css';

const MainContent = () => {
  return (
    <div className="main-content">
      <Header />
      <div className="content-wrapper">
        <div className="top-section">
          <ProfileCard />
          <StatsCards />
          <ReferEarn />
        </div>
        <div className="bottom-section">
          <UpcomingLessons />
          <PerformanceCharts />
          <FeedbackComponent />
        </div>
      </div>
    </div>
  );
};

export default MainContent;
