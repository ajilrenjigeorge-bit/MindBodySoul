import React from 'react';
import './SleepWaterTracker.css';
import SleepTracker from './SleepTracker';
import WaterIntakeTracker from './WaterIntakeTracker';

const SleepWaterTracker = () => {
  return (
    <div className="page">
      <div className="app">
        <div className="tracker-wrapper">
          <SleepTracker />
        </div>
        <div className="tracker-wrapper">
          <WaterIntakeTracker />
        </div>
      </div>
    </div>
  );
};

export default SleepWaterTracker;