// physical.js
import React from 'react';
import { Link } from 'react-router-dom';
import "./physical.css";
import docs from './images/docs.jpg';

const Physical = () => {
  return (
    <div className='phys'>
      <h1>PHYSICAL HEALTH</h1>
      <div classname='phys_cont' style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div className='sec'>
          <h2>Diet Section</h2>
          <img className='dietimg'
            src="https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D.jpg"
            alt="Diet Section"
            // style={{ width: '300px', height: '300px' }}
          />
          <br/>
          <button className='diet-butt' onClick={() => window.location.href="./Diet"}>Explore</button>
        </div>
        <div className='sec'>
          <h2>Exercise Section</h2>
          <img className='eximage'
            src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGV4ZXJjaXNlJTIwc2hvZXN8ZW58MHx8MHx8fDA%3D.jpg"
            alt="Exercise Section"
          />
          <br/>
          <button className='exercise-butt' onClick={() => window.location.href="./ExercisePage"}>Explore</button>
        </div>
        <div className='sec'>
          <h2>Contact</h2>
          <img className='conimg'
            src={docs}
            alt="Contact Section"
          />
          <br/>
          <button className='con-butt' onClick={() => window.location.href="./PContact"}>Explore</button>
        </div>
      </div>
    </div>
  );
};

export default Physical;
