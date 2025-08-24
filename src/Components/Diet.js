import React from 'react';
import { Link } from 'react-router-dom';
import "./Diet.css";

const Diet = () => {
  return (
    <div className='didi'>
      <h1>Diet</h1>
      <p>Satisfy your every craving</p>
      <div classname='didi_cont' style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div className='didi-sec'>
          <h2>Breakfast</h2>
          <img className='didi-img'
            src="https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJyZWFrZmFzdHxlbnwwfHwwfHx8MA%3D%3D.jpg"
            alt="Breakfast"
          />
          <br/>
          <button className='didi-button' onClick={() => window.location.href="./Breakfast"}>Start Tracking</button>
        </div>
        <div className='didi-sec'>
          <h2>Lunch</h2>
          <img className='didi-img'
            src="https://plus.unsplash.com/premium_photo-1694699355661-950297cbe618?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmljZSUyMGFuZCUyMGN1cnJ5fGVufDB8fDB8fHww.jpg"
            alt="Lunch"
          />
          <br/>
          <button className='didi-button' onClick={() => window.location.href="./Lunch"}>Start Tracking</button>
        </div>
        <div className='didi-sec'>
          <h2>Snacks</h2>
          <img className='didi-img'
            src="https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D.jpg"
            alt="Snacks"
          />
          <br/>
          <button className='didi-button' onClick={() => window.location.href="./Snacks"}>Start Tracking</button>
        </div>
        <div className='didi-sec'>
          <h2>Dinner</h2>
          <img className='didi-img'
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGlubmVyfGVufDB8fDB8fHww.jpg"
            alt="Dinner"
          />
          <br/>
          <button className='didi-button' onClick={() => window.location.href="./Dinner"}>Start Tracking</button>
        </div>
      </div>
    </div>
  );
};

export default Diet