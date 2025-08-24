// import React, { useState } from 'react';
// import './Breakfast.css';

// const Breakfast = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedItems, setSelectedItems] = useState([]);
//   const [showPopup, setShowPopup] = useState(false);
//   const [selectedItem, setSelectedItem] = useState({ name: '', calories: 0, quantity: 1, image: '' });

//   const foodItems = [
//     { name: 'Idli', calories: 40, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aWRsaXxlbnwwfHwwfHx8MA%3D%3D.jpg' },
//     { name: 'Omelette', calories: 150, image: 'https://c4.wallpaperflare.com/wallpaper/900/105/68/omelette-tomato-breakfast-bread-wallpaper-preview.jpg' },
//     { name: 'Upma', calories: 132, image: 'https://thumbs.dreamstime.com/b/upma-made-samolina-rava-upma-most-famous-south-indian-breakfast-item-which-beautifully-arranged-plate-banana-216111370.jpg' },
//     { name: 'Poha', calories: 250,image: 'https://t3.ftcdn.net/jpg/03/64/09/02/360_F_364090280_3uDOPwn1AOAICd0L37YZIZlEZgOEsuFl.jpg'},
//     { name: 'Dosa', calories: 133,image: 'https://www.awesomecuisine.com/wp-content/uploads/2009/06/Plain-Dosa.jpg'},
//     { name: 'Puri', calories: 101,image: 'https://www.yummytummyaarthi.com/wp-content/uploads/2023/03/poori-recipe-1.jpeg'},
//     { name: 'Chutney', calories: 105,image: 'https://c.ndtvimg.com/2020-12/nquqit88_coconut-chutney_625x300_02_December_20.jpg'},
//     { name: 'Misal Pav', calories: 289,image: 'https://www.chefkunalkapur.com/wp-content/uploads/2021/09/Misal-Pav-scaled-e1632546134621.jpg?v=1632546072.jpg'},
//     { name: 'Appam', calories: 87,image: 'https://thasneen.com/cooking/wp-content/uploads/2016/06/Appam-recipe.jpg'},
//   ];

//   const getFoodItemByName = (name) => {
//     return foodItems.find((item) => item.name.toLowerCase() === name.toLowerCase());
//   };

//   const handleSearch = () => {
//     const result = getFoodItemByName(searchTerm);
//     if (result) {
//       setSelectedItem({ ...result, quantity: 1 });
//       setShowPopup(true);
//     } else {
//       alert('Food item not found!');
//     }
//   };

//   const handleAddItem = () => {
//     setSelectedItems([...selectedItems, selectedItem]);
//     setShowPopup(false);
//   };

//   const handleReduceItem = () => {
//     const updatedItems = selectedItems.map((item) =>
//       item.name === selectedItem.name ? { ...item, quantity: item.quantity - 1 } : item
//     );
//     setSelectedItems(updatedItems.filter((item) => item.quantity > 0));
//     setShowPopup(false);
//   };

//   const handleQuantityChange = (value) => {
//     setSelectedItem({ ...selectedItem, quantity: Math.max(1, value) });
//   };

//   const calculateTotalCalories = () => {
//     return selectedItems.reduce((total, item) => total + item.calories * item.quantity, 0);
//   };

//   const handleTrack = () => {
//     const totalCalories = calculateTotalCalories();
//     alert(`Total Calories: ${totalCalories}`);
//   };

//   const handleSave = () => {
//     alert('Calories saved!');
//   };

//   return (
//     <div className="breakfast-container">
//       <h1>Breakfast Calorie Tracker</h1>
//       <div className="search-bar-bf">
//         <select
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         >
//           <option value="" disabled>Select a food item</option>
//           {foodItems.map((item) => (
//             <option key={item.name} value={item.name}>
//               {item.name}
//             </option>
//           ))}
//         </select>
//         <button onClick={handleSearch}>Search</button>
//       </div>

//       <div className="selected-items-bf">
//         <h2>Selected Items</h2>
//         <ul>
//           {selectedItems.map((item, index) => (
//             <li key={index}>
//               {item.name} - {item.calories} calories - Quantity: {item.quantity}
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Popup for selected item */}
//       {showPopup && (
//         <div className="popup-bf">
//           <h2>{selectedItem.name}</h2>
//           <img src={selectedItem.image} alt={selectedItem.name} />
//           <p>Calories: {selectedItem.calories}</p>
//           <p>Quantity: {selectedItem.quantity}</p>
//           <label>
//             Quantity:
//             <input
//               type="number"
//               min="1"
//               value={selectedItem.quantity}
//               onChange={(e) => handleQuantityChange(parseInt(e.target.value, 10))}
//             />
//           </label>
//           <button onClick={handleAddItem}>Add</button>
//           <button onClick={handleReduceItem}>Reduce</button>
//         </div>
//       )}
//       <div className="action-buttons">
//         <button onClick={handleTrack}>Track</button>
//         <button onClick={handleSave}>Save</button>
//       </div>
//     </div>
//   );
// };

// export default Breakfast;

import React, { useState } from 'react';
import './Breakfast.css';

const Breakfast = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedItem, setSelectedItem] = useState({ name: '', calories: 0, quantity: 1, image: '' });

  const foodItems = [
    { name: 'Idli', calories: 40, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aWRsaXxlbnwwfHwwfHx8MA%3D%3D.jpg' },
    { name: 'Omelette', calories: 150, image: 'https://c4.wallpaperflare.com/wallpaper/900/105/68/omelette-tomato-breakfast-bread-wallpaper-preview.jpg' },
    { name: 'Upma', calories: 132, image: 'https://thumbs.dreamstime.com/b/upma-made-samolina-rava-upma-most-famous-south-indian-breakfast-item-which-beautifully-arranged-plate-banana-216111370.jpg' },
    { name: 'Poha', calories: 250,image: 'https://t3.ftcdn.net/jpg/03/64/09/02/360_F_364090280_3uDOPwn1AOAICd0L37YZIZlEZgOEsuFl.jpg'},
    { name: 'Dosa', calories: 133,image: 'https://www.awesomecuisine.com/wp-content/uploads/2009/06/Plain-Dosa.jpg'},
    { name: 'Puri', calories: 101,image: 'https://www.yummytummyaarthi.com/wp-content/uploads/2023/03/poori-recipe-1.jpeg'},
    { name: 'Chutney', calories: 105,image: 'https://c.ndtvimg.com/2020-12/nquqit88_coconut-chutney_625x300_02_December_20.jpg'},
    { name: 'Misal Pav', calories: 289,image: 'https://www.chefkunalkapur.com/wp-content/uploads/2021/09/Misal-Pav-scaled-e1632546134621.jpg?v=1632546072.jpg'},
    { name: 'Appam', calories: 87,image: 'https://thasneen.com/cooking/wp-content/uploads/2016/06/Appam-recipe.jpg'},
  ];

  const getFoodItemByName = (name) => {
    return foodItems.find((item) => item.name.toLowerCase() === name.toLowerCase());
  };

  const handleSearch = () => {
    const result = getFoodItemByName(searchTerm);
    if (result) {
      setSelectedItem({ ...result, quantity: 1 });
      setShowPopup(true);
    } else {
      alert('Food item not found!');
    }
  };

  const handleAddItem = () => {
    setSelectedItems([...selectedItems, selectedItem]);
    setShowPopup(false);
  };

  const handleReduceItem = () => {
    const updatedItems = selectedItems.map((item) =>
      item.name === selectedItem.name ? { ...item, quantity: item.quantity - 1 } : item
    );
    setSelectedItems(updatedItems.filter((item) => item.quantity > 0));
    setShowPopup(false);
  };

  const handleQuantityChange = (value) => {
    setSelectedItem({ ...selectedItem, quantity: Math.max(1, value) });
  };

  const calculateTotalBreakfastCalories = () => {
    return selectedItems.reduce((total, item) => total + item.calories * item.quantity, 0);
  };

  const handleTrack = () => {
    const totalBreakfastCalories = calculateTotalBreakfastCalories();
    alert(`Total Calories: ${totalBreakfastCalories}`);
  };

  // const handleSave = () => {
  //   alert('Calories saved!');
  // };

  const handleSave = async () => {
    // alert('Calories saved!');
    const totalBreakfastCalories = calculateTotalBreakfastCalories();
    const token = "mongodb+srv://ajilrenjigeorge:ajilrenji@cluster0.yd3cvcb.mongodb.net/?retryWrites=true&w=majority"

    try {
      const response = await fetch("http://localhost:5000/save-calories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          totalBreakfastCalories,
        }),
      });
  
      const result = await response.json();
  
      if (result.status === "ok") {
        alert("Calories saved!");
      } else {
        alert("Error saving calories");
      }
    } catch (error) {
      console.error("Error saving calories", error);
    }
  };

  return (
    <div className="breakfast-container">
      <h1>Breakfast Calorie Tracker</h1>
      <div className="search-bar-bf">
        <select
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        >
          <option value="" disabled>Select a food item</option>
          {foodItems.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="selected-items-bf">
        <h2>Selected Items</h2>
        <ul>
          {selectedItems.map((item, index) => (
            <li key={index}>
              {item.name} - {item.calories} calories - Quantity: {item.quantity}
            </li>
          ))}
        </ul>
      </div>

      {/* Popup for selected item */}
      {showPopup && (
        <div className="popup-bf">
          <h2>{selectedItem.name}</h2>
          <img src={selectedItem.image} alt={selectedItem.name} />
          <p>Calories: {selectedItem.calories}</p>
          <p>Quantity: {selectedItem.quantity}</p>
          <label>
            Quantity:
            <input
              type="number"
              min="1"
              value={selectedItem.quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value, 10))}
            />
          </label>
          <button onClick={handleAddItem}>Add</button>
          <button onClick={handleReduceItem}>Reduce</button>
        </div>
      )}
      <div className="action-buttons">
        <button onClick={handleTrack}>Track</button>
        <button onClick={handleSave}>Save</button>
      </div>
    </div>
  );
};

export default Breakfast;
