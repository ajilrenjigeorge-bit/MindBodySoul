import React, { useState, useEffect } from 'react';
import './Profile.css';
import axios from 'axios';

const Profile = () => {
  const [name, setName] = useState(localStorage.getItem('name') || '');
  const [age, setAge] = useState(localStorage.getItem('age') || '');
  const [gender, setGender] = useState(localStorage.getItem('gender') || '');
  const [heightFeet, setHeightFeet] = useState(localStorage.getItem('heightFeet') || '');
  const [heightInches, setHeightInches] = useState(localStorage.getItem('heightInches') || '');
  const [heightCms, setHeightCms] = useState(localStorage.getItem('heightCms') || '');
  const [weightKgs, setWeightKgs] = useState(localStorage.getItem('weightKgs') || '');
  const [weightLbs, setWeightLbs] = useState(localStorage.getItem('weightLbs') || '');
  const [unitSystem, setUnitSystem] = useState('metric');
  const [bmi, setBMI] = useState(localStorage.getItem('bmi') || null);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    // Function to fetch user profile data
    const fetchProfileData = async () => {
      try {
        const response = await axios.post('http://localhost:5000/userData', {
          token: localStorage.getItem('token'),
        });
        const userData = response.data.data;

        // Update state with user profile data
        if (userData) {
          setName(userData.name || '');
          setAge(userData.age || '');
          setGender(userData.gender || '');
          setHeightFeet(userData.heightFeet || '');
          setHeightInches(userData.heightInches || '');
          setHeightCms(userData.heightCms || '');
          setWeightKgs(userData.weightKgs || '');
          setWeightLbs(userData.weightLbs || '');
          setBMI(userData.bmi || null);
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    fetchProfileData();
  }, []); // Empty dependency array ensures useEffect runs only once on component mount

  // Function to convert height to cm based on unit system
  const convertHeightToCm = () => {
    if (unitSystem === 'imperial') {
      return parseInt(heightFeet, 10) * 30.48 + parseInt(heightInches, 10) * 2.54;
    }
    return parseInt(heightCms, 10);
  };

  // Function to convert weight to kg based on unit system
  const convertWeightToKg = () => {
    if (unitSystem === 'imperial') {
      return parseInt(weightLbs, 10) * 0.453592;
    }
    return parseInt(weightKgs, 10);
  };

  // Function to calculate BMI
  const calculateBMI = () => {
    const heightInCm = convertHeightToCm();
    const weightInKg = convertWeightToKg();
    const bmiValue = weightInKg / ((heightInCm / 100) * (heightInCm / 100));
    setBMI(bmiValue.toFixed(2));
  };

  // Function to get BMI status
  const getBMIStatus = () => {
    if (bmi === null) {
      return '';
    } else if (bmi < 18.5) {
      return 'Underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
      return 'Normal weight';
    } else if (bmi >= 25 && bmi < 30) {
      return 'Overweight';
    } else {
      return 'Obese';
    }
  };

  // Function to handle saving profile
 // Function to handle saving profile
const handleSaveProfile = async () => {
  try {
    const response = await axios.post('http://localhost:5000/save-profile', {
      name,
      age,
      gender,
      height: unitSystem === 'imperial' ? convertHeightToCm() : parseInt(heightCms, 10),
      weight: unitSystem === 'imperial' ? convertWeightToKg() : parseInt(weightKgs, 10),
      bmi: bmi !== null ? parseFloat(bmi) : null,
      bmiStatus: bmi !== null ? getBMIStatus() : '',
    });

    console.log(response); // Log the response

    if (response.data.status === 'ok') {
      setSaveMessage('Profile saved successfully');
      localStorage.setItem('name', name);
      localStorage.setItem('age', age);
      localStorage.setItem('gender', gender);
      localStorage.setItem('heightFeet', heightFeet);
      localStorage.setItem('heightInches', heightInches);
      localStorage.setItem('heightCms', heightCms);
      localStorage.setItem('weightKgs', weightKgs);
      localStorage.setItem('weightLbs', weightLbs);
      localStorage.setItem('bmi', bmi);
    } else {
      setSaveMessage('Failed to save profile');
    }
  } catch (error) {
    console.error('Error saving profile:', error);
    setSaveMessage('Error saving profile');
  }
};

  return (
    <div className="profile-container">
      <div className="label1">
        <h2 className="text-white">PROFILE</h2>
      </div>
      <br />
      <div>
        <label className="lalala">
          Name:
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '170px', height: '10px' }} />
        </label>
        <br />
        <label className="lalala">
          Age:
          <input type="number" value={age} onChange={(e) => setAge(e.target.value)} style={{ width: '170px', height: '10px' }} />
        </label>
        <br />
        <label className="lalala">
          Gender:
          <select className="size" value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </label>
        <br />
        <label className="lalala">
          Choose Unit System:
          <select className="size" value={unitSystem} onChange={(e) => setUnitSystem(e.target.value)}>
            <option value="metric">Metric (cm/kg)</option>
            <option value="imperial">Imperial (feet/inches/lbs)</option>
          </select>
        </label>
        <br />
        {unitSystem === 'imperial' ? (
          <>
            <label className="lalala">
              Height (feet):
              <input type="number" value={heightFeet} onChange={(e) => setHeightFeet(e.target.value)} style={{ width: '170px', height: '10px' }} />
            </label>
            <label className="lalala">
              Height (inches):
              <input type="number" value={heightInches} onChange={(e) => setHeightInches(e.target.value)} style={{ width: '170px', height: '10px' }} />
            </label>
          </>
        ) : (
          <label className="lalala">
            Height (cm):
            <input type="number" value={heightCms} onChange={(e) => setHeightCms(e.target.value)} style={{ width: '170px', height: '10px' }} />
          </label>
        )}
        <br />
        {unitSystem === 'imperial' ? (
          <>
            <label className="lalala">
              Weight (lbs):
              <input type="number" value={weightLbs} onChange={(e) => setWeightLbs(e.target.value)} style={{ width: '170px', height: '10px' }} />
            </label>
          </>
        ) : (
          <label className="lalala">
            Weight (kg):
            <input type="number" value={weightKgs} onChange={(e) => setWeightKgs(e.target.value)} style={{ width: '170px', height: '10px' }} />
          </label>
        )}
        <br />
        <button onClick={calculateBMI}>Calculate BMI</button>
        {bmi !== null && (
          <div className="label1">
            <h2>Your BMI is: {bmi}</h2>
            <p>You are {getBMIStatus()}</p>
            <div className="bmichart">
              <img alt="" src="https://www.researchgate.net/publication/342927347/figure/tbl1/AS:918229446832128@1595934368235/Interpretation-of-the-BMI-results-kgm-2-for-adults-established-by-the-WHO-13.png"></img>
            </div>
          </div>
        )}
        <button onClick={handleSaveProfile}>Save</button>
        <p>{saveMessage}</p> {/* Display save message */}
        <br />
      </div>
    </div>
  );
};

export default Profile;