import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Chart from 'chart.js/auto';
import moment from 'moment';

const Extime = () => {
    const [exerciseTimeData, setExerciseTimeData] = useState([]);

  useEffect(() => {
    fetchExerciseTimeData();
  }, []);

  const fetchExerciseTimeData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/exercise-time');
      setExerciseTimeData(response.data);
      createChart(response.data);

    } catch (error) {
      console.error('Error fetching exercise time data:', error);
    }
  };

  const createChart = (data) => {
    const labels = data.map(entry => moment(entry.createdAt).format('DD MMMM YYYY'));
    const timeData = data.map(entry => entry.time);

    const ctx = document.getElementById('exerciseTimeChart');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Exercise Time',
            data: timeData,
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
      <h2>Exercise Time Data</h2>
      <canvas id="exerciseTimeChart" width="400" height="120"></canvas>
      
      <button onClick={() => {window.location.href="./WITchart";}}style={{ color: 'white',backgroundColor:'grey' }}>Next Page</button>
    </div>
  );
};

export default Extime;
