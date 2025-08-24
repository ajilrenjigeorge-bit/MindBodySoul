import React, { useState, useEffect } from 'react';
import glassImage from './images/glass.png';
import axios from 'axios';

const WaterIntakeTracker = () => {
  const [waterGlasses, setWaterGlasses] = useState(0);
  const [isWaterSaved, setIsWaterSaved] = useState(false);

  useEffect(() => {
    const savedWaterGlasses = localStorage.getItem('waterGlasses');
    if (savedWaterGlasses !== null) {
      setWaterGlasses(parseInt(savedWaterGlasses));
    } else {
      fetchWaterIntake();
    }
  }, []);

  const fetchWaterIntake = async () => {
    try {
      const response = await axios.get('http://localhost:5000/water-intake');
      if (response.data.length > 0) {
        const glasses = response.data[0].glasses;
        setWaterGlasses(glasses);
        localStorage.setItem('waterGlasses', glasses);
      }
    } catch (error) {
      console.error('Error fetching water intake:', error);
    }
  };

  const handleWaterChange = (amount) => {
    const newWaterGlasses = waterGlasses + amount;
    if (newWaterGlasses >= 0) {
      setIsWaterSaved(false); // Reset saved state
      setWaterGlasses(newWaterGlasses);
      localStorage.setItem('waterGlasses', newWaterGlasses);
    }
  };

  const handleSaveWater = async () => {
    try {
      await axios.post('http://localhost:5000/save-water-intake', { glasses: waterGlasses });
      setIsWaterSaved(true);
    } catch (error) {
      console.error('Error saving water intake:', error);
    }
  };

  return (
    <div className="tracker">
      <h2>Water Intake Tracker</h2>
      <p>Recommended daily water intake: 8 glasses</p>
      <div>
        <button onClick={() => handleWaterChange(-1)}>-</button>
        <span>{waterGlasses} glass</span>
        <button onClick={() => handleWaterChange(1)}>+</button>
      </div>
      <button onClick={handleSaveWater}>Save</button>
      {isWaterSaved && <p>Water intake saved successfully!</p>}
      <div className="glass-images">
        {Array.from({ length: waterGlasses }, (_, index) => (
          <img key={index} src={glassImage} alt="glass" className="glass-image" />
        ))}
      </div>
    </div>
  );
};

export default WaterIntakeTracker;