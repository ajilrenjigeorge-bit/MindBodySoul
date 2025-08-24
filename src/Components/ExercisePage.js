// ExercisePage.js
import React, { useState } from 'react';
import  './ExercisePage.css';
import { Link } from 'react-router-dom';

const ExercisePage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    
    console.log(`Explore ${category}`);
  };

  const categories = [
    { name: 'Leg', imageUrl: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVnJTIwZGF5fGVufDB8fDB8fHww.jpg' },
    { name: 'Abs', imageUrl: 'https://www.dmoose.com/cdn/shop/articles/1_c667d026-a8ea-4650-b389-9ae0e16f983f.jpg?v=1654956095.jpg' },
    { name: 'Chest', imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGd5bSUyMGV4ZXJjaXNlfGVufDB8fDB8fHww.jpg' },
    { name: 'Back', imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8eW9nYSUyMGV4ZXJjaXNlfGVufDB8fDB8fHww.jpg' },
    { name: 'Yoga', imageUrl: 'https://plus.unsplash.com/premium_photo-1663050712656-f240e3cdd7d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8.jpg' },
    { name: 'Biceps',imageUrl:'https://images.unsplash.com/photo-1574680088814-c9e8a10d8a4d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8.jpg'},
  ];

  return (
    <div className="exercise-page">
      <h1>SWEAT-SMILE-REPEAT</h1>
      <div className="ex_card-container">
        {categories.map((category) => (
          <div className="ex_card" key={category.name}>
            <img src={category.imageUrl} alt={category.name} className="card-image" />
            <div className="ex_card-content">
              <h2>{category.name}</h2>

              <Link to={`/category/${category.name.toLowerCase()}`}>
                <button className='exbut'>Explore</button>
              </Link>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExercisePage;
