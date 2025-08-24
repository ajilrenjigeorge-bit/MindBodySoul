// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import  './ChestDays.css';

// const exercises = [
//   { name: 'Exercise 1: Alternating Side Lunge Touch', description: (
//     <>
//       1. Stand tall with your feet hip-width apart.<br />
//       2. Step to the side with your right leg and touch the right foot with your left hand.<br />
//       3. Return to the starting position and repeat the movement with the left leg.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/09/alternating-side-lunge-touch-exercise-illustration-spotebi.gif' },
//   { name: 'Exercise 2: Bear Squat', description: (
//     <>
//       1. Get down on your hands and knees, with your wrists under your shoulders and your knees hip-width apart.<br />
//       2. Straighten your legs and lift your hips toward the ceiling.<br />
//       3. Return to the starting position and repeat until the set is complete.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/01/bear-squat-exercise-illustration-spotebi.gif' },
//   { name: 'Exercise 3: Bulgarian Split Squat', description: (
//     <>
//       1. Place a step or a box behind you and stand up tall.<br />
//       2. Position your right foot on top of the step, bend your knees and lower the hips until your left thigh is parallel to the floor.<br />
//       3. Return to the starting position and repeat.<br />
//       4. Switch legs.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/05/bulgarian-split-squat-exercise-illustration-spotebi.gif' },
//   { name: 'Exercise 4: Burpees', description: (
//     <>
//       1. Stand straight with your feet shoulder-width apart.<br />
//       2. Squat and place your hands in front of your feet.<br />
//       3. Jump back until your legs are fully extended and your body is in plank position.<br />
//       4. Do a push up, jump forward, and then push through the heels to return to the starting position.<br />
//       5. Repeat until the set is complete
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2014/10/burpees-exercise-illustration.gif' },
//  ];

// const Leg246 = () => {
//   const navigate = useNavigate();
//   const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
//   const [timer, setTimer] = useState(5);
//   const [restTimer, setRestTimer] = useState(3);
//   const [isResting, setIsResting] = useState(false);
//   // const [restImageUrl, setRestImageUrl] = useState('https://media1.giphy.com/media/xFmuT64Jto3mRO4w3G/200.webp?cid=ecf05e477n41r04fnyp7134mzgvmp56fp8adr3oax3u38gra&ep=v1_gifs_search&rid=200.webp&ct=g.gif');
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
//           // setRestImageUrl('https://media1.giphy.com/media/xFmuT64Jto3mRO4w3G/200.webp?cid=ecf05e477n41r04fnyp7134mzgvmp56fp8adr3oax3u38gra&ep=v1_gifs_search&rid=200.webp&ct=g.gif');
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
//     <div className="leg246-container">
//       <h1 className="exercise246-title">{isResting ? 'Take a Break' : exercises[currentExerciseIndex].name}</h1>
//       <div className="image246-leg">
//       <img
//         src={isResting ? restImageUrl : exercises[currentExerciseIndex].gifUrl}
//         alt={exercises[currentExerciseIndex].name}
//         className="exercise246-leg"
//         // style={{ maxWidth: '100%', maxHeight: '300px' }}
//       /></div>
//       {!isResting && (
//         <>
//           <p className="exercise246-description">{exercises[currentExerciseIndex].description}</p>
//           <p className="timer246-text">Exercise Time: {formatTime(timer)}</p>
//         </>
//       )}
//       {isResting && <p className="timer246-text">Rest Time: {formatTime(timer)}</p>}
//       {showEndWorkoutButton && (
//         <button className="end-button" onClick={handleEndWorkout}>End Workout</button>
//       )}
//     </div>
//   );
// };

// export default Leg246;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ChestDays.css';

const exercises = [
  { name: 'Exercise 1: Alternating Side Lunge Touch', description: (
    <>
      1. Stand tall with your feet hip-width apart.<br />
      2. Step to the side with your right leg and touch the right foot with your left hand.<br />
      3. Return to the starting position and repeat the movement with the left leg.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/09/alternating-side-lunge-touch-exercise-illustration-spotebi.gif' },
  { name: 'Exercise 2: Bear Squat', description: (
    <>
      1. Get down on your hands and knees, with your wrists under your shoulders and your knees hip-width apart.<br />
      2. Straighten your legs and lift your hips toward the ceiling.<br />
      3. Return to the starting position and repeat until the set is complete.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/01/bear-squat-exercise-illustration-spotebi.gif' },
  { name: 'Exercise 3: Bulgarian Split Squat', description: (
    <>
      1. Place a step or a box behind you and stand up tall.<br />
      2. Position your right foot on top of the step, bend your knees and lower the hips until your left thigh is parallel to the floor.<br />
      3. Return to the starting position and repeat.<br />
      4. Switch legs.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/05/bulgarian-split-squat-exercise-illustration-spotebi.gif' },
  { name: 'Exercise 4: Burpees', description: (
    <>
      1. Stand straight with your feet shoulder-width apart.<br />
      2. Squat and place your hands in front of your feet.<br />
      3. Jump back until your legs are fully extended and your body is in plank position.<br />
      4. Do a push up, jump forward, and then push through the heels to return to the starting position.<br />
      5. Repeat until the set is complete
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2014/10/burpees-exercise-illustration.gif' },
];

const restGifUrl = 'https://cdn.dribbble.com/users/437847/screenshots/3770748/comp_3.gif';

const Leg246 = () => {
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
    <div className="leg246-container">
      <h1 className="exercise246-title">{isResting ? 'Take a Break' : exercises[currentExerciseIndex].name}</h1>
      {isResting ? (
        <img src={restGifUrl} alt="Resting" className="exercise246-leg" />
      ) : (
        <img src={exercises[currentExerciseIndex].gifUrl} alt={exercises[currentExerciseIndex].name} className="exercise246-leg" />
      )}
      {!isResting && (
        <>
          <p className="exercise246-description">{exercises[currentExerciseIndex].description}</p>
          <p className="timer246-text">Exercise Time: {formatTime(timer)}</p>
        </>
      )}
      {isResting && <p className="timer246-text">Rest Time: {formatTime(timer)}</p>}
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

export default Leg246;
