// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import  './LegDays.css';

// const exercises = [
//   { name: 'Asana 1: Boat Pose | Paripurna Navasana', description: (
//     <>
//       1. Sit on the mat with your legs fully extended and lean your torso back.<br />
//       2. Raise both legs to a 45-degree angle and reach your arms to the front, keeping them parallel to the floor.<br />
//       3. Stay in boat pose for 30 seconds to 1 minute.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/06/boat-pose-paripurna-navasana-spotebi.jpg' },
//   { name: 'Asana 2: Bound Headstand Pose | Baddha Hasta Sirsasana', description:(
//     <>
//       1. Start in dolphin pose and position your hands close to a wall.<br />
//       2. Interlace your fingers, tuck your chin and place the crown of your head in front of the hands.<br />
//       3. Walk your feet in toward your elbows as much as you can, bend one knee at a time and bring it toward your chest.<br />
//       4. Find your balance and then straighten the legs up the wall.<br />
//       5. Stay in bound headstand pose for 30 seconds to 1 minute, return to dolphin pose and then rest into child’s pose.
//     </>
//   ) ,gifUrl: 'https://www.spotebi.com/wp-content/uploads/2017/02/bound-headstand-pose-baddha-hasta-sirsasana-spotebi.jpg' },
//   { name: 'Asana 3: Bow Pose | Dhanurasana', description:(
//     <>
//       1. Start in sphinx pose, bend your knees and grab the ankles.<br />
//       2. As you inhale, lift your hips and chest off the floor.<br />
//       3. As you exhale, lift your gaze and kick your feet up.<br />
//       4. Stay in bow pose for 20 to 30 seconds.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/06/bow-pose-dhanurasana-spotebi.jpg' },
//   { name: 'Asana 4: Child s Pose | Balasana', description: (
//     <>
//       1. Get down on your hands and knees.<br />
//       2. Sit on your heels, separate the knees, lay your torso down and stretch your arms in front of you.<br />
//       3. Rest your forehead on the mat and relax for 30 seconds to 1 minute.
//     </>
//   ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/01/childs-pose-balasana.jpg' },
//  ];

// const Yoga135 = () => {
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
//     <div className="leg135-container">
//       <h1 className="exercise-title">{isResting ? 'Take a Break' : exercises[currentExerciseIndex].name}</h1>
//       <div className="image-leg">
//       <img
//         src={isResting ? restImageUrl : exercises[currentExerciseIndex].gifUrl}
//         alt={exercises[currentExerciseIndex].name}
//         className="exercise-leg"
//         // style={{ maxWidth: '100%', maxHeight: '300px' }}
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

// export default Yoga135;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import  './LegDays.css';

const exercises = [
  { name: 'Asana 1: Boat Pose | Paripurna Navasana', description: (
    <>
      1. Sit on the mat with your legs fully extended and lean your torso back.<br />
      2. Raise both legs to a 45-degree angle and reach your arms to the front, keeping them parallel to the floor.<br />
      3. Stay in boat pose for 30 seconds to 1 minute.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/06/boat-pose-paripurna-navasana-spotebi.jpg' },
  { name: 'Asana 2: Bound Headstand Pose | Baddha Hasta Sirsasana', description:(
    <>
      1. Start in dolphin pose and position your hands close to a wall.<br />
      2. Interlace your fingers, tuck your chin and place the crown of your head in front of the hands.<br />
      3. Walk your feet in toward your elbows as much as you can, bend one knee at a time and bring it toward your chest.<br />
      4. Find your balance and then straighten the legs up the wall.<br />
      5. Stay in bound headstand pose for 30 seconds to 1 minute, return to dolphin pose and then rest into child’s pose.
    </>
  ) ,gifUrl: 'https://www.spotebi.com/wp-content/uploads/2017/02/bound-headstand-pose-baddha-hasta-sirsasana-spotebi.jpg' },
  { name: 'Asana 3: Bow Pose | Dhanurasana', description:(
    <>
      1. Start in sphinx pose, bend your knees and grab the ankles.<br />
      2. As you inhale, lift your hips and chest off the floor.<br />
      3. As you exhale, lift your gaze and kick your feet up.<br />
      4. Stay in bow pose for 20 to 30 seconds.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/06/bow-pose-dhanurasana-spotebi.jpg' },
  { name: 'Asana 4: Child s Pose | Balasana', description: (
    <>
      1. Get down on your hands and knees.<br />
      2. Sit on your heels, separate the knees, lay your torso down and stretch your arms in front of you.<br />
      3. Rest your forehead on the mat and relax for 30 seconds to 1 minute.
    </>
  ), gifUrl: 'https://www.spotebi.com/wp-content/uploads/2016/01/childs-pose-balasana.jpg' },
 ];

const restGifUrl = 'https://cdn.dribbble.com/users/437847/screenshots/3770748/comp_3.gif';

const Yoga135 = () => {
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
    <div className="leg135-container">
      <h1 className="exercise-title">{isResting ? 'Take a Break' : exercises[currentExerciseIndex].name}</h1>
      <div className="image-leg">
        <img
          src={isResting ? restGifUrl : exercises[currentExerciseIndex].gifUrl}
          alt={exercises[currentExerciseIndex].name}
          className="exercise-leg"
        />
      </div>
      {!isResting && (
        <>
          <p className="exercise-description">{exercises[currentExerciseIndex].description}</p>
          <p className="timer-text">Exercise Time: {formatTime(timer)}</p>
        </>
      )}
      {isResting && <p className="timer-text">Rest Time: {formatTime(timer)}</p>}
      {showDropdown && (
        <div>
          <p>Congratulations! You have completed all exercises for today.</p>
          <p>Save your yoga day progress:</p>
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

export default Yoga135;
