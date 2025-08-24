import React from 'react';
import { Link } from 'react-router-dom';
import "./sexual.css";
import genderImage from './images/gender.jpg';
import docs from './images/docs.jpg';

const Sexual= () => {
  return (
    <div className='phys'>
      <h1>SEXUAL HEALTH</h1>
      <div classname='phys_cont' style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div className='sex-sec'>
          <h2>Menstrual Calendar</h2>
          <img className='s-image'
            src="https://plus.unsplash.com/premium_photo-1702598826733-a88880fb496c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bWVuc2VzfGVufDB8fDB8fHww.jpg"
            alt="Menstrual Calendar"
          />
          <br/>
          <button className='s-butt' onClick={() => window.location.href="./MenstrualCalendar"}>Explore</button>
        </div>
        <div className='sex-sec'>
          <h2>Sex Education</h2>
          <img className='s-image'
            src="https://img.freepik.com/premium-vector/people-are-studying-sex-education-human-biology-anatomy-lesson-sexual-health-lesson-young-people-contraception-male-reproductive-system-body-internal-organ-sexuality-gender_458444-782.jpg"
            alt="Sex Education"
          />
          <br/>
          <button className='s-butt' onClick={() => window.location.href="./SexEducation"}>Explore</button>
        </div>
        <div className='sex-sec'>
          <h2>Gender Identity</h2>
          <img className='s-image'
            src={genderImage}
            alt="Gender Identity"
          />
          <br/>
          <button className='s-butt' onClick={() => window.location.href="./Gender"}>Explore</button>
        </div>
        <div className='sex-sec'>
          <h2>Contact</h2>
          <img className='s-image'
            src={docs}
            alt="Contact Section"
          />
          <br/>
          <button className='s-button' onClick={() => window.location.href="./SContact"}>Explore</button>
        </div>
      </div>
    </div>
  );
};

export default Sexual;
