import React, { useState } from 'react';
import "./PContact.css";

const PContact = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Ms.Ramisa Poojani', occupation: 'Dietician/Nutritionist', area: 'Andheri', contactNo: '99677 80603', googleMapsLink: 'https://maps.app.goo.gl/1kSitrmFsNQ2Wced7',imageUrl: 'https://lh3.googleusercontent.com/p/AF1QipMJgJH_MCMBo5N1V8_nsa4csc4ll6ULzSIToOG7=s1360-w1360-h1020'},
    { id: 2, name: 'Dr.Rishi Modi', occupation: 'Dietician/Nutritionist', area: 'Andheri', contactNo: '98331 66761', googleMapsLink: 'https://maps.app.goo.gl/Y7wTxVdHwSu3Y7bK9',imageUrl: 'https://static.wixstatic.com/media/6b433e_dba45cd032ab411cbe653966a1cdba84~mv2.jpg/v1/fill/w_717,h_1092,al_c,q_85,enc_auto/6b433e_dba45cd032ab411cbe653966a1cdba84~mv2.jpg'},
    { id: 3, name: 'Ms.Ruchi V', occupation: 'Yoga Trainer', area: 'Worli', contactNo: '022 4893 2501', googleMapsLink: 'https://maps.app.goo.gl/Ciit56gEc5raFXGCA',imageUrl: 'https://s3-ap-southeast-1.amazonaws.com/tv-prod/member/photo/6393937-medium190.jpg'},
    { id: 4, name: 'Mr.Vinod Channa', occupation: 'Gym Trainer', area: 'Bandra', contactNo: '91 9870406617', googleMapsLink: 'https://maps.app.goo.gl/j9oRJWRfGeyhBxBo6',imageUrl: 'https://vinodchannafitness.com/wp-content/uploads/2020/04/6-1024x1024.jpg'},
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

export default PContact;
