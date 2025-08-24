import React from 'react';

const WorkoutPlan = () => {
  const days = Array.from({ length: 30 }, (_, index) => index + 1);

  const handleTileClick = (day) => {
    // Implement your logic when a tile is clicked
    console.log(`Day ${day} clicked`);
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {days.map((day) => (
        <div
          key={day}
          style={{
            border: '1px solid #ccc',
            padding: '10px',
            margin: '10px',
            textAlign: 'center',
            width: '100px',
            cursor: 'pointer',
          }}
          onClick={() => handleTileClick(day)}
        >
          Day {day}
        </div>
      ))}
    </div>
  );
};

export default WorkoutPlan;