// // src/Day7.js
// import { bottom } from '@popperjs/core';
// import React from 'react';

// const Leg7= () => {
//   const imageStyle = {
//     width: '40%', 
//     borderRadius: '10px', 
//     boxShadow: '0 0 10px rgba(0, 0, 0, 0.2)', 
//     transition: 'transform 0.3s ease-in-out', 
//   marginTop:'50px',
//     // Hover effect to scale the image slightly
//     ':hover': {
//       transform: 'scale(1.05)',
//     },
//   };
//   return (
//     <div style={{backgroundColor:'gray',height:'100vh'}}>
//     <div>
//       <img src='https://i.pinimg.com/736x/ba/08/41/ba08415b54b70956b989306ce0295982.jpg' alt="Your Image Description" style={imageStyle}/>
//     </div>
//     </div>
//   );
// };

// export default Leg7;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Leg7 = () => {
  const [selectedDay, setSelectedDay] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [daySaved, setDaySaved] = useState(false); // New state to track if the day is saved
  const navigate = useNavigate();

  const handleSelectChange = (event) => {
    setSelectedDay(event.target.value);
  };

  const handleSaveDay = () => {
    // Save the selected day to the database
    console.log(`Selected day: ${selectedDay}`);
    // After saving the day, you can display a success message or perform any other action
    // For demonstration, I'll navigate to another page after saving the day
    setDaySaved(true); // Update the state to indicate the day is saved
    navigate('/ExercisePage');
  };

  useEffect(() => {
    // Simulate the completion of exercises and rest time
    setTimeout(() => {
      console.log("Setting showDropdown to true");
      setShowDropdown(true);
    }, 5000); // Adjust the timeout according to your actual exercise duration
  }, []);

  console.log("showDropdown:", showDropdown);

  return (
    <div style={{ backgroundColor: 'gray', height: '100vh', textAlign: 'center' }}>
      <img src="https://i.pinimg.com/736x/ba/08/41/ba08415b54b70956b989306ce0295982.jpg" alt="Leg Exercise Pose" style={{ width: '32%', borderRadius: '10px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.2)', transition: 'transform 0.3s ease-in-out', marginTop: '50px' }} />
      {showDropdown && !daySaved && (
        <div>
          <p>Save your leg day progress:</p>
          <select value={selectedDay} onChange={handleSelectChange}>
            {[...Array(30).keys()].map((day) => (
              <option key={day + 1} value={day + 1}>Leg Day {day + 1}</option>
            ))}
          </select>
          <button onClick={handleSaveDay}>Save Day</button>
        </div>
      )}
      {daySaved && (
        <p>Day saved successfully!</p>
      )}
    </div>
  );
};

export default Leg7;
