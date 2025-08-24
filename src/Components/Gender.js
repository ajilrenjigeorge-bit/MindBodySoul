// Gender.js

import React from 'react';
import './Gender.css';

const Gender = () => {
  const mainHeading = "Gender Identity";

  const genderIdentities = [
    { heading: 'Lesbian', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Orange_and_Pink_Lesbian_flag.svg/1200px-Orange_and_Pink_Lesbian_flag.svg.png' },
    { heading: 'Bisexual', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Bisexual_Pride_Flag.svg/383px-Bisexual_Pride_Flag.svg.png' },
    { heading: 'Non-Binary', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Nonbinary_flag.svg/383px-Nonbinary_flag.svg.png' },
    { heading: 'Genderfluid', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Genderfluidity_Pride-Flag.svg/360px-Genderfluidity_Pride-Flag.svg.png' },
    { heading: 'Pansexual', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Pansexuality_Pride_Flag.svg/383px-Pansexuality_Pride_Flag.svg.png' },
    { heading: 'Intersex', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Intersex_Pride_Flag.svg/383px-Intersex_Pride_Flag.svg.png' },
    { heading: 'Asexual', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Asexual_Pride_Flag.svg/270px-Asexual_Pride_Flag.svg.png' },
    { heading: 'Transgender', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Transgender_Pride_flag.svg/330px-Transgender_Pride_flag.svg.png' },
    { heading: 'Demisexual', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Demisexual_Pride_Flag.svg/270px-Demisexual_Pride_Flag.svg.png' },
    { heading: 'Aromatic', imageName: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Aromantic_Pride_Flag.svg/270px-Aromantic_Pride_Flag.svg.png' },
  ];

  const halfLength = Math.ceil(genderIdentities.length / 2);
  const firstRow = genderIdentities.slice(0, halfLength);
  const secondRow = genderIdentities.slice(halfLength);

  return (
    <div className="gender-container">
      <h1>{mainHeading}</h1>

      <div className="row">
        {firstRow.map((item, index) => (
          <div key={index} className="image-container">
            <h2>{item.heading}</h2>
            <img src={item.imageName} alt={item.heading} />
            <br/>
            <button className="gender-button" onClick={() => window.location.href="./Bisexual"}>Explore</button>
          </div>
        ))}
      </div>

      <div className="row">
        {secondRow.map((item, index) => (
          <div key={index} className="image-container">
            <h2>{item.heading}</h2>
            <img src={item.imageName} alt={item.heading} />
            <br/>
            <button className="gender-button" onClick={() => window.location.href="./Trans"}>Explore</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gender;
