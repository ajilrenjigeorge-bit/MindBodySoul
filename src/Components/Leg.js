import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import './Leg.css';
import axios from 'axios';

const Leg = () => {

  const [lastDayCompleted, setLastDayCompleted] = useState(0);

  useEffect(() => {
    axios.post('/get-last-leg-day')
      .then(response => {
        if (response.data.status === 'ok') {
          setLastDayCompleted(response.data.lastDay);
          if (response.data.lastDay > 0) {
            alert(`Day ${response.data.lastDay} completed`);
          }
        }
      })
      .catch(error => {
        console.error('Error retrieving last leg day:', error);
      });
  }, []);

  const handleStartClick = (day) => {
    
    console.log(`Start Day ${day}`);
    
    if (day === 1 || day === 3 || day === 5 || day === 8 || day === 10 || day === 12 || day === 15 || day === 17 || day === 19 || day === 22 || day === 24 || day === 26 || day === 29) {
      window.location.href = '/Leg135';
    } else if (day === 2 || day === 4 || day === 6 || day === 9 || day === 11 || day === 13 || day === 16 || day === 18 || day === 20 || day === 23 || day === 25 || day === 27 || day === 30) {
      window.location.href = '/Leg246';
    } else if (day === 7 || day === 14 || day === 21 || day === 28) {
      window.location.href = '/Leg7';
    }
  };

  const renderCards = () => {
    const cards = [];
    for (let day = 1; day <= 30; day++) {
      cards.push(
        <div className="leg-card" key={day}>
          <h2>Day {day}</h2>
          <button className='leg_but'onClick={() => handleStartClick(day)}>Start</button>
        </div>
      );
    }
    return cards;
  };

  return <div className="leg-card-container">{renderCards()}</div>;
};

export default Leg;


