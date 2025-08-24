import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Chart from 'chart.js/auto';
import moment from 'moment';

const Progress = () => {
  const [caloriesData, setCaloriesData] = useState([]);

  useEffect(() => {
    fetchCaloriesData();
  }, []);

  const fetchCaloriesData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/last-five-dates');
      setCaloriesData(response.data);
      createChart(response.data);

    } catch (error) {
      console.error('Error fetching calorie data:', error);
    }
  };

  const createChart = (data) => {
    // const labels = data.map(entry => entry._id);
    const labels = data.map(entry => moment(entry._id).format('DD MMMM YYYY'));
    const breakfastData = data.map(entry => entry.breakfast);
    const lunchData = data.map(entry => entry.lunch);
    const snacksData = data.map(entry => entry.snacks);
    const dinnerData = data.map(entry => entry.dinner);

    const ctx = document.getElementById('caloriesChart');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Breakfast',
            data: breakfastData,
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1
          },
          {
            label: 'Lunch',
            data: lunchData,
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          },
          {
            label: 'Snacks',
            data: snacksData,
            backgroundColor: 'rgba(255, 206, 86, 0.5)',
            borderColor: 'rgba(255, 206, 86, 1)',
            borderWidth: 1
          },
          {
            label: 'Dinner',
            data: dinnerData,
            backgroundColor: 'rgba(75, 192, 192, 0.5)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
          }
        ]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  };

  return (
    <div>
      <h2>Calorie Data</h2>
      <canvas id="caloriesChart" width="400" height="120"></canvas>
      <button onClick={() => {window.location.href="./Extime";}}style={{ color: 'white',backgroundColor:'grey' }}>Next Page</button>
    </div>
  );
};

export default Progress;
