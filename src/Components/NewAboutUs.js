import React from 'react';
import './NewAboutUs.css'; // Import your CSS file for styling

const NewAboutUs = () => {
  return (
    <div className="new-about-us-container">
      <div className="new-about-us-content">
        <h1>Welcome to MindBodySoul</h1>
        <p>At MindBodySoul, we are committed to nurturing the connection between the mind, body, and soul to help you achieve holistic wellness. Our mission is to provide you with the tools, resources, and inspiration to lead a balanced and fulfilling life.</p>
        <p>Whether you're striving to improve your physical fitness, explore mindfulness practices, or embark on a spiritual journey, we're here to support you every step of the way.</p>
        <p>Join us on this transformative journey and unlock your full potential!</p>
      </div>
      <div className="new-about-us-developers">
        <h2>Meet Our Developers</h2>
        <div className="developer">
          <div className="developer-image aiswarya"></div>
          <p>Aiswarya Thomas</p>
        </div>
        <div className="developer">
          <div className="developer-image ajil"></div>
          <p>Ajil Renji George</p>
        </div>
      </div>
    </div>
  );
};

export default NewAboutUs;