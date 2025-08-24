import React, { useState, useEffect } from 'react';
import sleepImage from './images/sleep.png';
import axios from 'axios';

const SleepTracker = () => {
  const [sleepHours, setSleepHours] = useState(0);
  const [isSleepSaved, setIsSleepSaved] = useState(false);

  useEffect(() => {
    const savedSleepHours = localStorage.getItem('sleepHours');
    if (savedSleepHours !== null) {
      setSleepHours(parseInt(savedSleepHours));
    } else {
      fetchSleepHours();
    }
  }, []);

  const fetchSleepHours = async () => {
    try {
      const response = await axios.get('http://localhost:5000/sleep-hours');
      if (response.data.length > 0) {
        const hours = response.data[0].hours;
        setSleepHours(hours);
        localStorage.setItem('sleepHours', hours);
      }
    } catch (error) {
      console.error('Error fetching sleep hours:', error);
    }
  };

  const handleSleepChange = (amount) => {
    const newSleepHours = sleepHours + amount;
    if (newSleepHours >= 0) {
      setIsSleepSaved(false); // Reset saved state
      setSleepHours(newSleepHours);
      localStorage.setItem('sleepHours', newSleepHours);
    }
  };

  const handleSaveSleep = async () => {
    try {
      await axios.post('http://localhost:5000/save-sleep-hours', { hours: sleepHours });
      setIsSleepSaved(true);
    } catch (error) {
      console.error('Error saving sleep hours:', error);
    }
  };

  return (
    <div className="tracker">
      <h2>Sleep Tracker</h2>
      <p>Recommended daily sleep duration: 7-9 hours</p>
      <div>
        <button onClick={() => handleSleepChange(-1)}>-</button>
        <span>{sleepHours} hours</span>
        <button onClick={() => handleSleepChange(1)}>+</button>
      </div>
      <button onClick={handleSaveSleep}>Save</button>
      {isSleepSaved && <p>Sleep hours saved successfully!</p>}
      <div className="sleep-images">
        {Array.from({ length: sleepHours }, (_, index) => (
          <img key={index} src={sleepImage} alt="sleep" className="sleep-image" />
        ))}
      </div>
    </div>
  );
};

export default SleepTracker;