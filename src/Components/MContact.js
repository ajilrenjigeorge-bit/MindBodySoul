import React, { useState } from 'react';
import "./PContact.css";

const MContact = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Ms.Harleen Kaur', occupation: 'Psychologist/Counsellor', area: 'Parel', contactNo: '918929779967', googleMapsLink: 'https://maps.app.goo.gl/UDq4ohQaGngtRyzq6',imageUrl: 'https://lh3.googleusercontent.com/p/AF1QipPPbbQcbTn40GxivvFaJaHZEJbFend-0vjlc3Z6=s1360-w1360-h1020'},
    { id: 2, name: 'Dr.Aman Bhonsle', occupation: 'Psychologist/Counsellor', area: 'Goregaon', contactNo: '020 7117 3187', googleMapsLink: 'https://maps.app.goo.gl/ZanT32rEvunRNd1RA',imageUrl: 'https://assets.lybrate.com/f_auto,c_limit,w_384,q_auto/img/documents/doctor/dp/732ee58d918ec901555350755445bba2/Psychology-AmanBhonsle-Mumbai-edb257'},
    { id: 3, name: 'Dr.Neha Shah', occupation: 'Psychiatrist', area: 'Chembur', contactNo: '022 4893 2501', googleMapsLink: 'https://maps.app.goo.gl/YAcckQsMxSiyJmgx5',imageUrl: 'https://assets.lybrate.com/f_auto,c_limit,w_1080,q_auto/img/documents/doctor/dp/a7ff38d8fcb0805d7573d57aeb8e2ebc/Psychiatry-NehaShah-3f26a7.jpg'},
    { id: 4, name: 'Dr.Kedar Tilwe', occupation: 'Psychiatrist', area: 'Vashi', contactNo: '91 9870406617', googleMapsLink: 'https://maps.app.goo.gl/BudWJabwqrYESa6Q8',imageUrl: 'https://assets.lybrate.com/f_auto,c_limit,w_384,q_auto/img/documents/doctor/dp/ebd8d25a42ea2fb02f14021ab8e5caf5/Psychiatry-KedarTilwe-Navi-Mumbai-ec914c'},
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

export default MContact;
