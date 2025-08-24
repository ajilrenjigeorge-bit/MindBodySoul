// import React, { useState } from 'react';
// import './Breakfast.css'; 

// const Dinner = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedItems, setSelectedItems] = useState([]);
//   const [showPopup, setShowPopup] = useState(false);
//   const [selectedItem, setSelectedItem] = useState({ name: '', calories: 0, quantity: 1, image: '' });
    
//     const foodItems = [
//       { name: 'Rice', calories: 130, image: 'https://www.southernliving.com/thmb/gYgRHO3BcxYaaZmtbJ_nFkqtiG8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/How_To_Cook_Rice_007-71c450b1a0684fb28e729228fc300676.jpg' },
//       { name: 'Chapati', calories: 71, image: 'https://images.unsplash.com/photo-1633442496018-6872fbfbbcc7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hhcGF0aXxlbnwwfHwwfHx8MA%3D%3D.jpg' },
//       { name: 'Dal', calories: 198, image: 'https://c.ndtvimg.com/2022-07/dv06ter_dal_625x300_13_July_22.jpg' },
//       { name: 'Veg Pulao', calories: 231,image: 'https://swatisani.net/kitchen/wp-content/uploads/2015/10/IMG_9517.jpg'},
//       { name: 'Chicken Biryani', calories: 850,image: 'https://vismaifood.com/storage/app/uploads/public/e12/7b7/127/thumb__700_0_0_0_auto.jpg'},
//       { name: 'Palak Paneer', calories: 374,image: 'https://www.finedininglovers.com/sites/g/files/xknfdk626/files/2023-09/palak-paneer.jpg'},
//       { name: 'Fish Fry', calories: 267,image: 'https://i0.wp.com/www.pepperdelight.com/wp-content/uploads/2016/02/kerala-fish-fry-meen-varathathu-2.jpg?resize=6000%2C3702.jpg'},
//       { name: 'Pav Bhaji', calories: 401,image: 'https://pinkispalate.files.wordpress.com/2021/05/img_9514.jpg'},
//       { name: 'Chowmein', calories: 459,image: 'https://i0.wp.com/dishesandflavors.com/wp-content/uploads/2021/01/Veg-Chow-Mein.jpg'},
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
//       <h1>Dinner Calorie Tracker</h1>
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

// export default Dinner;

import React, { useState } from 'react';
import './Breakfast.css'; 

const Dinner = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedItem, setSelectedItem] = useState({ name: '', calories: 0, quantity: 1, image: '' });
    
    const foodItems = [
      { name: 'Rice', calories: 130, image: 'https://www.southernliving.com/thmb/gYgRHO3BcxYaaZmtbJ_nFkqtiG8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/How_To_Cook_Rice_007-71c450b1a0684fb28e729228fc300676.jpg' },
      { name: 'Chapati', calories: 71, image: 'https://images.unsplash.com/photo-1633442496018-6872fbfbbcc7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hhcGF0aXxlbnwwfHwwfHx8MA%3D%3D.jpg' },
      { name: 'Dal', calories: 198, image: 'https://c.ndtvimg.com/2022-07/dv06ter_dal_625x300_13_July_22.jpg' },
      { name: 'Veg Pulao', calories: 231,image: 'https://swatisani.net/kitchen/wp-content/uploads/2015/10/IMG_9517.jpg'},
      { name: 'Chicken Biryani', calories: 850,image: 'https://vismaifood.com/storage/app/uploads/public/e12/7b7/127/thumb__700_0_0_0_auto.jpg'},
      { name: 'Palak Paneer', calories: 374,image: 'https://www.finedininglovers.com/sites/g/files/xknfdk626/files/2023-09/palak-paneer.jpg'},
      { name: 'Fish Fry', calories: 267,image: 'https://i0.wp.com/www.pepperdelight.com/wp-content/uploads/2016/02/kerala-fish-fry-meen-varathathu-2.jpg?resize=6000%2C3702.jpg'},
      { name: 'Pav Bhaji', calories: 401,image: 'https://pinkispalate.files.wordpress.com/2021/05/img_9514.jpg'},
      { name: 'Chowmein', calories: 459,image: 'https://i0.wp.com/dishesandflavors.com/wp-content/uploads/2021/01/Veg-Chow-Mein.jpg'},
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

  const calculateTotalDinnerCalories = () => {
    return selectedItems.reduce((total, item) => total + item.calories * item.quantity, 0);
  };

  const handleTrack = () => {
    // Implement your tracking functionality here
    const totalDinnerCalories = calculateTotalDinnerCalories();
    alert(`Total Calories: ${totalDinnerCalories}`);
  };

  const handleSave =async () => {
    // Implement your save functionality here
    // You can send the selectedItems to your database
    // alert('Calories saved!');
    const totalDinnerCalories = calculateTotalDinnerCalories();
    const token = "mongodb+srv://ajilrenjigeorge:ajilrenji@cluster0.yd3cvcb.mongodb.net/?retryWrites=true&w=majority"


    try {
      const response = await fetch("http://localhost:5000/save-calories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          totalDinnerCalories,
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
      <h1>Dinner Calorie Tracker</h1>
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

export default Dinner;
