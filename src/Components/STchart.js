import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Chart from 'chart.js/auto';
import moment from 'moment';

const STchart = () => {
  const [sleepData, setSleepData] = useState([]);

  useEffect(() => {
    fetchSleepData();
  }, []);

  const fetchSleepData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/sleep-hours');
      setSleepData(response.data);
      createChart(response.data);

    } catch (error) {
      console.error('Error fetching sleep data:', error);
    }
  };

  const createChart = (data) => {
    const labels = data.map(entry => moment(entry.date).format('DD MMMM YYYY'));
    const hoursData = data.map(entry => entry.hours);

    const ctx = document.getElementById('sleepChart');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Sleep Hours',
            data: hoursData,
            backgroundColor: 'rgba(153, 102, 255, 0.5)',
            borderColor: 'rgba(153, 102, 255, 1)',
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
      <h2>Sleep Tracker</h2>
      <canvas id="sleepChart" width="400" height="120"></canvas>
    </div>
  );
};

export default STchart;