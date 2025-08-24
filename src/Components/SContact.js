import React, { useState } from 'react';
import "./PContact.css";

const SContact = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Dr. Sanjay Erande', occupation: 'Sexologist', area: 'Matunga', contactNo: '020 7117 1708', googleMapsLink: 'https://maps.app.goo.gl/ayFEhQ3uQNxN79MP6',imageUrl: 'https://assets.lybrate.com/f_auto,c_limit,w_384,q_auto/img/documents/doctor/dp/8c4ad04e9ec0966a2a3db786c2c93e38/Sexology-SanjayErande-Pune-8e51bd.jpg'},
    { id: 2, name: 'Dr.A Kumar', occupation: 'Sexologist', area: 'Dadar', contactNo: '020 7117 3187', googleMapsLink: 'https://maps.app.goo.gl/u5cGHog1DHijmqj38',imageUrl: 'https://assets.lybrate.com/f_auto,c_limit,w_384,q_auto/img/documents/doctor/dp/7b5f933de1e162bd4584cb2a43d9033b/Sexology-AKumar-Mumbai-Maharashtra-India-eda190'},
    { id: 3, name: 'Dr.Bhavini Shah Balakrishnan', occupation: 'Gynecologist', area: 'Parel', contactNo: '022 4893 2501', googleMapsLink: 'https://maps.app.goo.gl/C3Dd74gYcRCe6ZgT8',imageUrl: 'https://assets.lybrate.com/f_auto,c_limit,w_384,q_auto/img/documents/doctor/dp/f8cea111a5a2a9cf4619f7d5681c2b82/Gynaecology-BhaviniShahBalakrishnan-Mumbai-b22728.jpg'},
    { id: 4, name: 'Dr.Jagdip Shah', occupation: 'Gynecologist', area: 'Ghatkopar', contactNo: '91 9870406617', googleMapsLink: 'https://maps.app.goo.gl/LqHEbV6A2xnu9o1x9',imageUrl: 'https://assets.lybrate.com/f_auto,c_limit,w_384,q_auto/img/documents/doctor/dp/7215eafc43a67ef01461102da04f3405/Gynaecology-JagdipShah-Mumbai-fd4684.jpg'},
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const filteredContacts = contacts.filter(contact =>
    contact.area.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className='phy-con'>
    <div className="container-contact">
      <h2>Contact Professionals</h2>
      <div className="input-container">
        <input
          type="text"
          placeholder="Search by area..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
      {filteredContacts.map(contact => (
        <section key={contact.id} className="contact-section">
          <h3>{contact.name}</h3>
          <img src={contact.imageUrl} alt={contact.name} className="contact-image" />
          <p>Occupation: {contact.occupation}</p>
          <p>Area: {contact.area}</p>
          <p>Contact No: {contact.contactNo}</p>
          <p><a href={contact.googleMapsLink} target="_blank" rel="noopener noreferrer">View on Google Maps</a></p>
        </section>
      ))}
    </div>
    </div>
  );
};

export default SContact;
