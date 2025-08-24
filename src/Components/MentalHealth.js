import React from 'react';
import './MentalHealth.css';
import { Link } from 'react-router-dom';

const MentalHealth = () => {
  const handleCardClick = (title) => {
    console.log(`Clicked on ${title} card`);
  };

  return (
    <div className="mental-health-container">
      <h1 className="page-heading">MENTAL HEALTH</h1>
      <div className="card-container">
        <Link to="/MeditationExercisesPage" className="card" onClick={() => handleCardClick("Meditation Exercises")}>
          <h2>Meditation Exercises</h2>
        </Link>
        <Link to="/SleepWaterTracker" className="card" onClick={() => handleCardClick("Sleep and Water Tracker")}>
          <h2>Sleep and Water Tracker</h2>
        </Link>
        <div className="card" onClick={() => handleCardClick("Podcasts")}>
          <h2>Podcasts</h2>
        </div>
        <div className="card" onClick={() => handleCardClick("Contact")}>
          <h2>Contact</h2>
        </div>
      </div>
    </div>
  );
};

export default MentalHealth;