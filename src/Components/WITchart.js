import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Chart from 'chart.js/auto';
import moment from 'moment';

const WITchart = () => {
  const [waterIntakeData, setWaterIntakeData] = useState([]);

  useEffect(() => {
    fetchWaterIntakeData();
  }, []);

  const fetchWaterIntakeData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/water-intake');
      setWaterIntakeData(response.data);
      createChart(response.data);

    } catch (error) {
      console.error('Error fetching water intake data:', error);
    }
  };

  const createChart = (data) => {
    const labels = data.map(entry => moment(entry.createdAt).format('DD MMMM YYYY'));
    const waterData = data.map(entry => entry.glasses);

    const ctx = document.getElementById('waterIntakeChart');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Water Intake',
            data: waterData,
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          }
        ]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true
          },
          x: {
            // Display more results on the x-axis
            maxTicksLimit: 10 // You can adjust this limit as needed
          }
        }
      }
    });
  };

  return (
    <div>
      <h2>Water Intake Tracker</h2>
      <canvas id="waterIntakeChart" width="400" height="120"></canvas>
      
      <button onClick={() => {window.location.href="./STchart";}}style={{ color: 'white',backgroundColor:'grey' }}>Next Page</button>
    </div>
  );
};

export default WITchart;