// import React, { useState } from 'react';
// import './Breakfast.css'; 

// const Snacks= () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedItems, setSelectedItems] = useState([]);
//   const [showPopup, setShowPopup] = useState(false);
//   const [selectedItem, setSelectedItem] = useState({ name: '', calories: 0, quantity: 1, image: '' });
    
//     const foodItems = [
//       { name: 'Vada Pav', calories: 290, image: 'https://vaya.in/recipes/wp-content/uploads/2018/03/Vada-Pav.jpg' },
//       { name: 'Medu Vada', calories: 97, image: 'https://roopsrecipes.files.wordpress.com/2017/07/picsart_07-02-03-31-20.jpg' },
//       { name: 'Tea', calories: 62, image: 'https://images.news18.com/ibnlive/uploads/2023/05/international-tea-day-2023.jpg' },
//       { name: 'Coffee', calories: 33,image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D.jpg'},
//       { name: 'Maggi', calories: 310,image: 'https://images.aws.nestle.recipes/resized/cbcb7cf4e86fcb7e462b74bcb7fc697e_A42I1905_944_531.jpg'},
//       { name: 'Samosa', calories: 173,image: 'https://eastafricachef.com/wp-content/uploads/2023/07/samosa-1000x600.jpeg'},
//       { name: 'Paneer Pizza', calories: 632,image: 'https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/64fa92ae0b5cc697616a5616/o0-bxfrq9sbdj7gtlfinqrr_ktqusyqru6oexrs9ri_ebkt51xyuj_eg4g8otszfy8q3gsthmzlgjattx5psra_ndjw7sfu_br5c5-a-640x640.jpg'},
//     ];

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
//     // Implement your tracking functionality here
//     const totalCalories = calculateTotalCalories();
//     alert(`Total Calories: ${totalCalories}`);
//   };

//   const handleSave = () => {
//     // Implement your save functionality here
//     // You can send the selectedItems to your database
//     alert('Calories saved!');
//   };

//   return (
//     <div className="breakfast-container">
//       <h1>Snacks Calorie Tracker</h1>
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
//       {/* List of selected items */}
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

//       {/* Track and Save buttons */}
//       <div className="action-buttons">
//         <button onClick={handleTrack}>Track</button>
//         <button onClick={handleSave}>Save</button>
//       </div>
//     </div>
//   );
// };

// export default Snacks;

import React, { useState } from 'react';
import './Breakfast.css'; 

const Snacks= () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedItem, setSelectedItem] = useState({ name: '', calories: 0, quantity: 1, image: '' });
    
    const foodItems = [
      { name: 'Vada Pav', calories: 290, image: 'https://vaya.in/recipes/wp-content/uploads/2018/03/Vada-Pav.jpg' },
      { name: 'Medu Vada', calories: 97, image: 'https://roopsrecipes.files.wordpress.com/2017/07/picsart_07-02-03-31-20.jpg' },
      { name: 'Tea', calories: 62, image: 'https://images.news18.com/ibnlive/uploads/2023/05/international-tea-day-2023.jpg' },
      { name: 'Coffee', calories: 33,image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D.jpg'},
      { name: 'Maggi', calories: 310,image: 'https://images.aws.nestle.recipes/resized/cbcb7cf4e86fcb7e462b74bcb7fc697e_A42I1905_944_531.jpg'},
      { name: 'Samosa', calories: 173,image: 'https://eastafricachef.com/wp-content/uploads/2023/07/samosa-1000x600.jpeg'},
      { name: 'Paneer Pizza', calories: 632,image: 'https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/64fa92ae0b5cc697616a5616/o0-bxfrq9sbdj7gtlfinqrr_ktqusyqru6oexrs9ri_ebkt51xyuj_eg4g8otszfy8q3gsthmzlgjattx5psra_ndjw7sfu_br5c5-a-640x640.jpg'},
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

  const calculateTotalSnacksCalories = () => {
    return selectedItems.reduce((total, item) => total + item.calories * item.quantity, 0);
  };

  const handleTrack = () => {
    // Implement your tracking functionality here
    const totalSnacksCalories = calculateTotalSnacksCalories();
    alert(`Total Calories: ${totalSnacksCalories}`);
  };

  const handleSave = async() => {
    // Implement your save functionality here
    // You can send the selectedItems to your database
    // alert('Calories saved!');
    const totalSnacksCalories = calculateTotalSnacksCalories();
    const token = 'mongodb+srv://Aiswarya21:Aiswarya21@cluster0.psekcgh.mongodb.net/?retryWrites=true&w=majority'
  
    try {
      const response = await fetch("http://localhost:5000/save-calories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          totalSnacksCalories,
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
      <h1>Snacks Calorie Tracker</h1>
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
      {/* List of selected items */}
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

      {/* Track and Save buttons */}
      <div className="action-buttons">
        <button onClick={handleTrack}>Track</button>
        <button onClick={handleSave}>Save</button>
      </div>
    </div>
  );
};

export default Snacks;
