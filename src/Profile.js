import React, { useState } from 'react';
import './Profile.css';

const Profile = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBMI] = useState(null);


  const calculateBMI = () => {
    const heightInMeters = height / 100;
    const bmiValue = weight / (heightInMeters * heightInMeters);
    setBMI(bmiValue.toFixed(2));
  };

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

  return (
    <div className="profile-container">
      <h2>PROFILE</h2>
        <div>

          <label>
            Name:
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <br />
          <br/>
          <label>
            Age:
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
          </label>
          <br/>
          <br />
          <label>
            Gender:
            <select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
          <br />
          <br/>
          <label>
        Height (cm):
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </label>
      <br />
      <br/>
      <label>
        Weight (kg):
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </label>
      <br />
      <br/>
      <button onClick={calculateBMI}>Calculate BMI</button>
      {bmi !== null && (
            <div>
              <h2>Your BMI is: {bmi}</h2>
              <p>You are {getBMIStatus()}</p>
            </div>
          )}
          <button>Save</button>
        </div>
      <div className='bmichart'>
        <img alt='' src='https://www.researchgate.net/publication/342927347/figure/tbl1/AS:918229446832128@1595934368235/Interpretation-of-the-BMI-results-kgm-2-for-adults-established-by-the-WHO-13.png'></img>
      </div>
    </div>
  );
};

export default Profile;