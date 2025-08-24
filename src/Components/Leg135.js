// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import  './LegDays.css';

// const exercises = [
//   { name: 'Exercise 1: Jump Squat', description: (
//     <>
//       1. Stand with your feet a little wider than shoulder-width apart, your toes pointing slightly outward, and sit back.<br />
//       2. Push through the heels to jump up, spinning to the left 180 degrees.<br />
//       3. Land on your toes with your k      nees slightly bent and squat.<br />
//       4. Quickly jump up, spinning to the right, and go back into the squat position.<br />
//       5. Repeat until the set is complete.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/12/180-jump-squat-exercise-illustration-spotebi.gif' },
//   { name: 'Exercise 2: Alternating Dumbell Swing', description: (
//     <>
//       1. Stand with your feet shoulder-width apart, your toes pointed slightly outward, and hold a dumbbell in your right hand.<br />
//       2. Squat and bring the dumbbell between your legs.<br />
//       3. Stand up, swing the dumbbell up to about chest height, and switch it to your left hand.<br />
//       4. Return to the squat position, and keep alternating hands for the duration of the set.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/04/alternating-dumbbell-swing-exercise-illustration-spotebi.gif' },
//   { name: 'Exercise 3: Alternating Side Lunge', description: (
//     <>
//       1. Stand tall with your feet hip-width apart.<br />
//       2. Step out to the side with your left leg, bend your left knee and push your hips back.<br />
//       3. Return to the starting position and repeat the movement with the right leg.<br />
//       4. Keep alternating legs until the set is complete.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/02/alternating-side-lunge-exercise-illustration.gif' },
//   { name: 'Exercise 4: Ankle Circles', description: (
//     <>
//       1. Stand upright with your feet hip-width apart and your arms by your sides.<br />
//       2. Shift your weight to the right leg and point your left toes down into the ground.<br />
//       3. Start rotating your left foot, making small circles with your ankles.<br />
//       4. Repeat the exercise with your right foot.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/03/ankle-circles-exercise-illustration.gif' },
//  ];

// const Leg135 = () => {
//   const navigate = useNavigate();
//   const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
//   const [timer, setTimer] = useState(5);
//   const [restTimer, setRestTimer] = useState(3);
//   const [isResting, setIsResting] = useState(false);
//   const[restImageUrl, setRestImageUrl] = useState('https://cdn.dribbble.com/users/437847/screenshots/3770748/comp_3.gif');
//   const [showEndWorkoutButton, setShowEndWorkoutButton] = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (timer > 0) {
//         setTimer(timer - 1);
//       } else {
//         if (isResting) {
//           const nextIndex = currentExerciseIndex + 1;

//           if (nextIndex < exercises.length) {
//             setCurrentExerciseIndex(nextIndex);
//             setIsResting(false);
//             setTimer(5);
//           } else {
//             setShowEndWorkoutButton(true);
//             clearInterval(interval);
//           }
//         } else {
//           setIsResting(true);
//           setTimer(restTimer);
//           setRestImageUrl('https://cdn.dribbble.com/users/437847/screenshots/3770748/comp_3.gif');
//         }
//       }
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [timer, restTimer, isResting, setCurrentExerciseIndex, currentExerciseIndex]);

//   const formatTime = (seconds) => {
//     const minutes = Math.floor(seconds / 60);
//     const remainingSeconds = seconds % 60;
//     return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
//   };

//   const handleEndWorkout = () => {
//     navigate('/ExercisePage');
//   };

//   return (
//     <div className="leg135-container">
//       <h1 className="exercise-title">{isResting ? 'Take a Break' : exercises[currentExerciseIndex].name}</h1>
//       <div className="image-leg">
//       <img
//         src={isResting ? restImageUrl : exercises[currentExerciseIndex].gifUrl}
//         alt={exercises[currentExerciseIndex].name}
//         className="exercise-leg"
//       /></div>
//       {!isResting && (
//         <>
//           <p className="exercise-description">{exercises[currentExerciseIndex].description}</p>
//           <p className="timer-text">Exercise Time: {formatTime(timer)}</p>
//         </>
//       )}
//       {isResting && <p className="timer-text">Rest Time: {formatTime(timer)}</p>}
//       {showEndWorkoutButton && (
//         <button className="end-button" onClick={handleEndWorkout}>End Workout</button>
//       )}
//     </div>
//   );
// };

// export default Leg135;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHistory } from 'react-router-dom';
import './LegDays.css';
import axios from 'axios';

const exercises = [
  { name: 'Exercise 1: Jump Squat', description: (
    <>
      1. Stand with your feet a little wider than shoulder-width apart, your toes pointing slightly outward, and sit back.<br />
      2. Push through the heels to jump up, spinning to the left 180 degrees.<br />
      3. Land on your toes with your knees slightly bent and squat.<br />
      4. Quickly jump up, spinning to the right, and go back into the squat position.<br />
      5. Repeat until the set is complete.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/12/180-jump-squat-exercise-illustration-spotebi.gif' },
  { name: 'Exercise 2: Alternating Dumbell Swing', description: (
    <>
      1. Stand with your feet shoulder-width apart, your toes pointed slightly outward, and hold a dumbbell in your right hand.<br />
      2. Squat and bring the dumbbell between your legs.<br />
      3. Stand up, swing the dumbbell up to about chest height, and switch it to your left hand.<br />
      4. Return to the squat position, and keep alternating hands for the duration of the set.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/04/alternating-dumbbell-swing-exercise-illustration-spotebi.gif' },
  { name: 'Exercise 3: Alternating Side Lunge', description: (
    <>
      1. Stand tall with your feet hip-width apart.<br />
      2. Step out to the side with your left leg, bend your left knee and push your hips back.<br />
      3. Return to the starting position and repeat the movement with the right leg.<br />
      4. Keep alternating legs until the set is complete.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/02/alternating-side-lunge-exercise-illustration.gif' },
  { name: 'Exercise 4: Ankle Circles', description: (
    <>
      1. Stand upright with your feet hip-width apart and your arms by your sides.<br />
      2. Shift your weight to the right leg and point your left toes down into the ground.<br />
      3. Start rotating your left foot, making small circles with your ankles.<br />
      4. Repeat the exercise with your right foot.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/03/ankle-circles-exercise-illustration.gif' },
];

const restGifUrl = 'https://cdn.dribbble.com/users/437847/screenshots/3770748/comp_3.gif';

const Leg135 = () => {
  const navigate = useNavigate();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timer, setTimer] = useState(5);
  const [restTimer, setRestTimer] = useState(3);
  const [isResting, setIsResting] = useState(false);
  const [selectedLegDay, setSelectedLegDay] = useState('');
  const [showCongrats, setShowCongrats] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (timer > 0) {
        setTimer(timer - 1);
      } else {
        if (isResting) {
          const nextIndex = currentExerciseIndex + 1;

          if (nextIndex < exercises.length) {
            setCurrentExerciseIndex(nextIndex);
            setIsResting(false);
            setTimer(5);
          }
        } else {
          setIsResting(true);
          setTimer(restTimer);
          if (currentExerciseIndex === exercises.length - 1) {
            setShowCongrats(true);
          }
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, restTimer, isResting, setCurrentExerciseIndex, currentExerciseIndex]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  const handleLegDaySelect = (event) => {
    setSelectedLegDay(event.target.value);
  };

  const handleEndWorkout = () => {
    navigate('/ExercisePage');
  };

  return (
    <div className="leg135-container">
      <h1 className="exercise135-title">{isResting ? 'Take a Break' : exercises[currentExerciseIndex].name}</h1>
      {isResting ? (
        <img src={restGifUrl} alt="Resting" className="exercise246-leg" />
      ) : (
        <img src={exercises[currentExerciseIndex].gifUrl} alt={exercises[currentExerciseIndex].name} className="exercise246-leg" />
      )}
      {!isResting && (
        <>
          <p className="exercise135-description">{exercises[currentExerciseIndex].description}</p>
          <p className="timer135-text">Exercise Time: {formatTime(timer)}</p>
        </>
      )}
      {isResting && <p className="timer135-text">Rest Time: {formatTime(timer)}</p>}
      {showCongrats && (
        <div>
          <p>Congratulations! You have completed all exercises for today.</p>
          <p>Save your leg day progress:</p>
          <select value={selectedLegDay} onChange={handleLegDaySelect}>
            {[...Array(30).keys()].map((day) => (
              <option key={day + 1} value={day + 1}>Leg Day {day + 1}</option>
            ))}
          </select>
          <button onClick={handleEndWorkout}>End Workout</button>
        </div>
      )}
    </div>
  );
};


export default Leg135;