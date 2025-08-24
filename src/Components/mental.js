import React from 'react';
import { Link } from 'react-router-dom';
import "./sexual.css";
import musicImage from './images/music.jpg';
import docs from './images/docs.jpg';

const Mental= () => {
  return (
    <div className='phys'>
      <h1>MENTAL HEALTH</h1>
      <div classname='phys_cont' style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div className='sex-sec'>
          <h2>Meditation</h2>
          <img className='s-image'
            src="https://images.unsplash.com/photo-1610295272575-7376b67b3e96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE1fHxtZWRpdGF0aW9ufGVufDB8MHwwfHx8MA%3D%3D.jpg"
            alt="Meditation"
          />
          <br/>
          <button className='s-butt' onClick={() => window.location.href="./MeditationExercisesPage"}>Explore</button>
        </div>
        <div className='sex-sec'>
          <h2>Lifestyle Counters</h2>
          <img className='s-image'
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpVsAcppN_ECbByiaLH4kcDpJfZEpCGpNB8VznRJj1lnBmEA8-PE1sfpwSfQRSeCQt4Mw&usqp=CAU.jpg"
            alt="Sex Education"
          />
          <br/>
          <button className='s-butt' onClick={() => window.location.href="./SleepWaterTracker"}>Explore</button>
        </div>
        <div className='sex-sec'>
          <h2>Ambient Sounds</h2>
          <img className='s-image'
           src={musicImage} alt="Ambient music" 
          />
          <br/>
          <button className='s-butt' onClick={() => window.location.href="./Sounds"}>Explore</button>
        </div>
        <div className='sex-sec'>
          <h2>Contact</h2>
          <img className='s-image'
            src={docs}
            alt="Contact Section"
          />
          <br/>
          <button className='s-button' onClick={() => window.location.href="./MContact"}>Explore</button>
        </div>
      </div>
    </div>
  );
};

export default Mental;
