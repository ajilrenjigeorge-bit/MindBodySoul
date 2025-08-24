import React from 'react';


const TileComponent = ({ imageSrc, title, description }) => {
  const descriptionHtml = { __html: description.replace(/\n/g, '<br />') };

  return (
    <div className="tile">
      <img src={imageSrc} alt={title} className="tile-image" />
      <div className="tile-content">
        <h3>{title}</h3>
        <p dangerouslySetInnerHTML={descriptionHtml}></p>
      </div>
    </div>
  );
};

export default TileComponent;