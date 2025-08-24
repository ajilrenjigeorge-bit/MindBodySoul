// import React from 'react';
// import './Sounds.css'; // Assuming you have a CSS file for styling

// const Sounds = () => {
//   return (
//     <div className="sounds-container">
//       <div className="s_tiles relaxation">
//         <p>Relaxation</p>
//         <button className="play-button">Play</button>
//       </div>
//       <div className="s_tiles stress-relief">
//         <p>Stress Relief</p>
//         <button className="play-button">Play</button>
//       </div>
//       <div className="s_tiles mindfulness">
//         <p>Mindfulness</p>
//         <button className="play-button">Play</button>
//       </div>
//       <div className="s_tiles sleep">
//         <p>Focus</p>
//         <button className="play-button">Play</button>
//       </div>
//       <div className="s_tiles energy-boost">
//         <p>Sleep</p>
//         <button className="play-button">Play</button>
//       </div>
//       <div className="s_tiles focus">
//         <p>Energy Boost</p>
//         <button className="play-button">Play</button>
//       </div>
//     </div>
//   );
// };

// export default Sounds;


import React, { useState } from 'react';
import './Sounds.css'; // Assuming you have a CSS file for styling

const Sounds = () => {
  const [selectedTracks, setSelectedTracks] = useState({}); // State to store selected tracks for each container

  // Function to handle track selection for a specific container
  const handleTrackSelect = (containerId, track) => {
    setSelectedTracks(prevSelectedTracks => ({
      ...prevSelectedTracks,
      [containerId]: track
    }));
  };

  return (
    <div className="sounds-container">
      <div className="s_tiles relaxation">
        <p>Relaxation</p>
        <select onChange={(e) => handleTrackSelect("relaxation", e.target.value)}>
          <option value="">Select Track</option>
          <option value="Moonlight.mp3">Moonlight</option>
          <option value="MelodyOfNature.mp3">Melody of Nature</option>
          <option value="Healing.mp3">Healing</option>
          {/* Add more options for tracks */}
        </select>
        {selectedTracks["relaxation"] && (
          <>
            <p>{selectedTracks["relaxation"]}</p>
            <audio id="audio-relaxation" src={`audio/${selectedTracks["relaxation"]}`} controls></audio>
          </>
        )}
      </div>
      <div className="s_tiles stress-relief">
        <p>Stress Relief</p>
        <select onChange={(e) => handleTrackSelect("stress-relief", e.target.value)}>
          <option value="">Select Track</option>
          <option value="DraftsForDaydreaming.mp3">Drafts For Daydreaming</option>
          <option value="ColourfulFlowers.mp3">Colourful Flowers</option>
          <option value="MemoriesOfSpring.mp3">Memories of Spring</option>
          {/* Add more options for tracks */}
        </select>
        {selectedTracks["stress-relief"] && (
          <>
            <p>{selectedTracks["stress-relief"]}</p>
            <audio id="audio-stress-relief" src={`audio/${selectedTracks["stress-relief"]}`} controls></audio>
          </>
        )}
      </div>
      <div className="s_tiles mindfulness">
        <p>Mindfulness</p>
        <select onChange={(e) => handleTrackSelect("mindfulness", e.target.value)}>
          <option value="">Select Track</option>
          <option value="LunarNewYear.mp3">Lunar New Year</option>
          <option value="Sovereign.mp3">Sovereign</option>
          <option value="Forsaken.mp3">Forsaken</option>
          {/* Add more options for tracks */}
        </select>
        {selectedTracks["mindfulness"] && (
          <>
            <p>{selectedTracks["mindfulness"]}</p>
            <audio id="audio-mindfulness" src={`audio/${selectedTracks["mindfulness"]}`} controls></audio>
          </>
        )}
      </div>

      <div className="s_tiles sleep">
        <p>Sleep</p>
        <select onChange={(e) => handleTrackSelect("sleep", e.target.value)}>
          <option value="">Select Track</option>
          <option value="Reverie.mp3">Reverie</option>
          <option value="EveningImprovisation.mp3">Evening Improvisation</option>
          <option value="DontForgetMe.mp3">Don't Forget Me</option>
          {/* Add more options for tracks */}
        </select>
        {selectedTracks["sleep"] && (
          <>
            <p>{selectedTracks["sleep"]}</p>
            <audio id="audio-sleep" src={`audio/${selectedTracks["sleep"]}`} controls></audio>
          </>
        )}
      </div>

      <div className="s_tiles energy-boost">
        <p>Energy Boost</p>
        <select onChange={(e) => handleTrackSelect("energy-boost", e.target.value)}>
          <option value="">Select Track</option>
          <option value="LifeLike.mp3">Life Like</option>
          <option value="Countdown.mp3">Countdown</option>
          <option value="EnjoyLong.mp3">Enjoy Long</option>
          {/* Add more options for tracks */}
        </select>
        {selectedTracks["energy-boost"] && (
          <>
            <p>{selectedTracks["energy-boost"]}</p>
            <audio id="audio-energy-boost" src={`audio/${selectedTracks["energy-boost"]}`} controls></audio>
          </>
        )}
      </div>

      <div className="s_tiles focus">
        <p>Focus</p>
        <select onChange={(e) => handleTrackSelect("focus", e.target.value)}>
          <option value="">Select Track</option>
          <option value="TheBeatOfNature.mp3">The Beat of Nature</option>
          <option value="MotivationalEpic.mp3">Motivational Epic</option>
          <option value="SummerWalk.mp3">Summer Walk</option>
          {/* Add more options for tracks */}
        </select>
        {selectedTracks["focus"] && (
          <>
            <p>{selectedTracks["focus"]}</p>
            <audio id="audio-focus" src={`audio/${selectedTracks["focus"]}`} controls></audio>
          </>
        )}
      </div>
    </div>
  );
};

export default Sounds;