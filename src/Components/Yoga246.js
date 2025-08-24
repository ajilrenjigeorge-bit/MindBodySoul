// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import  './ChestDays.css';

// const exercises = [
//   { name: 'Asana 1: Eagle Pose | Garudasana', description: (
//     <>
//       1. Stand up straight, stretch your arms forward, open your back and cross your left arm on top of the right.<br />
//       2. Bend your elbows, raise and cross your forearms, so that the palms of your hands are facing each other.<br />
//       3. Bend your knees and put your weight on the left foot. Pull your right knee toward the chest and then cross your right thigh over the left and hook the right foot behind the left calf.<br />
//       4. Stay in eagle pose for 15 to 30 seconds and then repeat with the arms and legs reversed.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/11/eagle-pose-garudasana.jpg' },
//   { name: 'Asana 2: Dolphin Pose | Ardha Pincha Mayurasana', description: (
//     <>
//       1. Get down on your hands and knees, with your knees under the hips and your hands under the shoulders.<br />
//       2. Press your palms and forearms into the floor, place the soles of your feet on the floor and as you straighten the knees, lift your hips up and back.<br />
//       3. Stay in dolphin pose for 30 seconds to 1 minute.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/08/dolphin-pose-ardha-pincha-mayurasana-spotebi.jpg' },
//   { name: 'Asana 3: Cow Pose | Bitilasana', description: (
//     <>
//       1. Start on your hands and knees with your hands directly under the shoulders and your knees under the hips.<br />
//       2. Inhale as you lift your head, chest, and hips, and curve your belly down toward the floor.<br />
//       3. Exhale as you come back to a neutral position and repeat 10 to 20 times.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/11/cow-pose-bitilasana.jpg' },
//   { name: 'Asana 4: Crescent Lunge Pose | Anjaneyasana', description: (
//     <>
//       1. Start in standing forward bend and, as you inhale, step your right leg straight back.<br />
//       2. Lift your torso and sweep your arms out to the sides and overhead.<br />
//       3. Stay in crescent lunge pose for 30 seconds to 1 minute.<br />
//       4. Exhale, place your hands on the floor, step your left leg back, beside the right, and walk your hands back to standing forward bend.<br />
//       5. Repeat with the opposite leg.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/03/crescent-lunge-pose-anjaneyasana-spotebi.jpg' },
//  ];

// const Yoga246 = () => {
//   const navigate = useNavigate();
//   const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
//   const [timer, setTimer] = useState(5);
//   const [restTimer, setRestTimer] = useState(3);
//   const [isResting, setIsResting] = useState(false);
// //   const [restImageUrl, setRestImageUrl] = useState('https://media1.giphy.com/media/xFmuT64Jto3mRO4w3G/200.webp?cid=ecf05e477n41r04fnyp7134mzgvmp56fp8adr3oax3u38gra&ep=v1_gifs_search&rid=200.webp&ct=g.gif');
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
//         //   setRestImageUrl('https://media1.giphy.com/media/xFmuT64Jto3mRO4w3G/200.webp?cid=ecf05e477n41r04fnyp7134mzgvmp56fp8adr3oax3u38gra&ep=v1_gifs_search&rid=200.webp&ct=g.gif');
//         setRestImageUrl('https://cdn.dribbble.com/users/437847/screenshots/3770748/comp_3.gif');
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

// export default Yoga246;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ChestDays.css';

const exercises = [
  { name: 'Asana 1: Eagle Pose | Garudasana', description: (
    <>
      1. Stand up straight, stretch your arms forward, open your back and cross your left arm on top of the right.<br />
      2. Bend your elbows, raise and cross your forearms, so that the palms of your hands are facing each other.<br />
      3. Bend your knees and put your weight on the left foot. Pull your right knee toward the chest and then cross your right thigh over the left and hook the right foot behind the left calf.<br />
      4. Stay in eagle pose for 15 to 30 seconds and then repeat with the arms and legs reversed.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/11/eagle-pose-garudasana.jpg' },
  { name: 'Asana 2: Dolphin Pose | Ardha Pincha Mayurasana', description: (
    <>
      1. Get down on your hands and knees, with your knees under the hips and your hands under the shoulders.<br />
      2. Press your palms and forearms into the floor, place the soles of your feet on the floor and as you straighten the knees, lift your hips up and back.<br />
      3. Stay in dolphin pose for 30 seconds to 1 minute.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/08/dolphin-pose-ardha-pincha-mayurasana-spotebi.jpg' },
  { name: 'Asana 3: Cow Pose | Bitilasana', description: (
    <>
      1. Start on your hands and knees with your hands directly under the shoulders and your knees under the hips.<br />
      2. Inhale as you lift your head, chest, and hips, and curve your belly down toward the floor.<br />
      3. Exhale as you come back to a neutral position and repeat 10 to 20 times.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2015/11/cow-pose-bitilasana.jpg' },
  { name: 'Asana 4: Crescent Lunge Pose | Anjaneyasana', description: (
    <>
      1. Start in standing forward bend and, as you inhale, step your right leg straight back.<br />
      2. Lift your torso and sweep your arms out to the sides and overhead.<br />
      3. Stay in crescent lunge pose for 30 seconds to 1 minute.<br />
      4. Exhale, place your hands on the floor, step your left leg back, beside the right, and walk your hands back to standing forward bend.<br />
      5. Repeat with the opposite leg.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/03/crescent-lunge-pose-anjaneyasana-spotebi.jpg' },
];

const restGifUrl = 'https://cdn.dribbble.com/users/437847/screenshots/3770748/comp_3.gif';

const Yoga246 = () => {
  const navigate = useNavigate();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timer, setTimer] = useState(5);
  const [restTimer, setRestTimer] = useState(3);
  const [isResting, setIsResting] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedYogaDay, setSelectedYogaDay] = useState('');
  const [showEndWorkoutButton, setShowEndWorkoutButton] = useState(false);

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
          } else {
            setShowEndWorkoutButton(true);
            clearInterval(interval);
          }
        } else {
          setIsResting(true);
          setTimer(restTimer);
          if (currentExerciseIndex === exercises.length - 1) {
            setShowDropdown(true);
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

  const handleEndWorkout = () => {
    navigate('/ExercisePage');
  };

  const handleYogaDaySelect = (event) => {
    setSelectedYogaDay(event.target.value);
  };

  return (
    <div className="leg246-container">
      <h1 className="exercise246-title">{isResting ? 'Take a Break' : exercises[currentExerciseIndex].name}</h1>
      <div className="image246-leg">
        <img
          src={isResting ? restGifUrl : exercises[currentExerciseIndex].gifUrl}
          alt={exercises[currentExerciseIndex].name}
          className="exercise246-leg"
        />
      </div>
      {!isResting && (
        <>
          <p className="exercise246-description">{exercises[currentExerciseIndex].description}</p>
          <p className="timer246-text">Exercise Time: {formatTime(timer)}</p>
        </>
      )}
      {isResting && <p className="timer246-text">Rest Time: {formatTime(timer)}</p>}
      {showDropdown && (
        <div>
          <p>Congratulations! You have completed all exercises for today.</p>
          <p>Save your leg day progress:</p>
          <select value={selectedYogaDay} onChange={handleYogaDaySelect}>
            {[...Array(30).keys()].map((day) => (
              <option key={day + 1} value={day + 1}>Yoga Day {day + 1}</option>
            ))}
          </select>
          <button onClick={handleEndWorkout}>End Workout</button>
        </div>
      )}
    </div>
  );
};

export default Yoga246;
