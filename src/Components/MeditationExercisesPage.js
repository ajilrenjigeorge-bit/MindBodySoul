import React, { useState, useEffect } from 'react';
import './MeditationExercisesPage.css';
import axios from 'axios';
import Chart from 'chart.js/auto';
import moment from 'moment';
import TileComponent from './TileComponent';

const MeditationExercisesPage = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [meditationData, setMeditationData] = useState([]);

  useEffect(() => {
    fetchExerciseTime();
    fetchMeditationData();
  }, []);

  const fetchExerciseTime = async () => {
    try {
      const response = await axios.get('http://localhost:5000/get-exercise-time');
      if (response.data.time) {
        setTime(response.data.time);
      }
    } catch (error) {
      console.error('Error fetching exercise time:', error);
    }
  };

  const fetchMeditationData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/meditation-data');
      setMeditationData(response.data);
      createMeditationChart(response.data);
    } catch (error) {
      console.error('Error fetching meditation data:', error);
    }
  };

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isRunning]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    const shouldReset = window.confirm(`Are you sure you want to reset the timer? You've spent ${formatTime(time)} exercising.`);

    if (shouldReset) {
      setIsRunning(false);
      setTime(0);
    }
  };

  const saveTime = async () => {
    const shouldSave = window.confirm(`Do you want to save the time you've spent exercising?`);

    if (shouldSave) {
      try {
        await axios.post('http://localhost:5000/save-exercise-time', { time });
        alert('Exercise time saved successfully!');
      } catch (error) {
        console.error('Error saving exercise time:', error);
        alert('Failed to save exercise time');
      }
    }
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    return formattedTime;
  };

  const createMeditationChart = (data) => {
    const labels = data.map(entry => moment(entry.date).format('DD MMMM YYYY'));
    const meditationTimeData = data.map(entry => entry.meditationTime);

    const ctx = document.getElementById('meditationChart');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Meditation Time',
            data: meditationTimeData,
            fill: false,
            borderColor: 'rgb(54, 162, 235)',
            tension: 0.1
          }
        ]
      },
      options: {
        scales: {
          x: {
            type: 'time',
            time: {
              unit: 'day'
            }
          },
          y: {
            beginAtZero: true
          }
        }
      }
    });
  };

  return (
    <div className="meditation-exercises-page-container">
      <div className="timer-container">
        <div className={`circle ${isRunning ? 'running' : ''}`}>
          <span>{formatTime(time)}</span>
        </div>
        <div className="buttons-container">
          <button onClick={startTimer}>Start</button>
          <button onClick={stopTimer}>Stop</button>
          <button onClick={resetTimer}>Reset</button>
          <button onClick={saveTime}>Save</button>
        </div>
      </div>
      <div className="chart-container">
        <h2>Meditation Time</h2>
        <canvas id="meditationChart" width="400" height="200"></canvas>
      </div>
      <div className="tiles-container">
        <TileComponent
          imageSrc="/images/fb.png"
          title="Focused Breathing"
          description="Take a comfortable seat, keeping your spine straight. Observe the natural inhale and exhale of your breath. Start to pay extra attention to the gaps — the spaces between your inhales and exhales. Notice them start to expand. Try to keep your body very still and breathe softly. If your mind wanders, come back to simply observing the breath."
        />
        <TileComponent
          imageSrc="/images/bb.png"
          title="Box Breathing"
          description="Inhale for 4 seconds. Hold the breath for 4 seconds. Exhale for 4 seconds. Hold the breath for 4 seconds."
        />
        <TileComponent
          imageSrc="/images/arm.png"
          title="Anxiety Relief Meditation"
          description="Find a comfortable position. As you close your eyes, place one hand on your heart and one hand low on your belly. Breathe deeply, and notice how it feels to offer yourself supportive physical touch. Stay here for a few cycles of breath. With eyes still closed, ask yourself: “Where in my body am I holding this anxiety?” Focus on that part of your body. In your mind, assign a color, shape, or texture to the anxiety. Keeping the visual in your mind’s eye, draw the attention back to breath. Focus now on your exhalations. With every breath out, visualize the anxiety leaving your body. Ask yourself: “What do I need in this moment?” This is a place to feel into your inner guidance, rather than to think through it. Stay with the meditative reflection for as long as you need to feel complete."
        />
          <TileComponent
          imageSrc="/images/tm.png"
          title="Transcendental Meditation"
          description="Find a TM course or TM instructor.
          Receive your particular mantra, which is a phrase that you are to repeat in your mind during the meditation.
          Sit comfortably with your eyes closed and repeat the mantra until your time is up. Don’t worry about other thoughts that may come in; just focus on your mantra."
        />
        <TileComponent
          imageSrc="/images/mm.png"
          title="Mindfulness Meditation"
          description="Either sit in stillness or practice during a repetitive activity.
          Focus on your breath, or on each movement of the activity. Focus on the breath, or focus on the activity with intent.
          Repeat several times, or set an alarm for a specific amount of time."
        />
        <TileComponent
          imageSrc="/images/wm.png"
          title="Walking Meditation"
          description="Find a path that you want to use for your meditation. Consider starting with a short route.
          Begin walking on this path. Slow and steady is key.
          Focus on the physical feeling of each step, and perhaps let your steps fall into a rhythm with your breath.
          Consider starting small, such as 5 minutes, then increasing this time as you get used to the practice."
        />
        <TileComponent
          imageSrc="/images/tim.png"
          title="Trauma-informed meditation"
          description="Listen to your favorite song. Try to notice things about it that you’ve never noticed before.
          Walk around your space and notice different textures. What do the walls feel like? What’s the softest thing around you?
          Go for a walk and count your steps. See how many steps you can take before your mind wanders off without you. What’s your high score?
          Stretch. Notice how it feels in each of your muscles. Try to keep an even breathing rhythm.
          Take notice of all the colors around you. Which ones draw your attention? Which ones blend in?"
        />
        <TileComponent
          imageSrc="/images/mm2.png"
          title="Mantra meditation: ‘I am’ mantras"
          description="Before you meditate, check in with yourself:
          How have I been feeling lately?
          How am I feeling in this moment?
          What do I need?
          Choose a word or two that capture the feeling or emotion you’d like to focus on.
          Set a timer for as long or as short as you’d like. Consider starting with at least 5 minutes.
          Find a comfortable position. Close your eyes and give yourself a few minutes to rest in relaxation, then bring attention to your breath.
          On your inhales, repeat to yourself (out loud or in your mind): “I am…”
          On your exhales, repeat the word or phrase that you chose:
          I am enough.
          I am allowed to make mistakes.
          I am grateful.
          I am powerful.
          As you slowly draw in and release each breath, practice cultivating the feeling or experience of your statement.
          When your timer goes off, give yourself a moment or two to pause in gentle reflection as you return to your body.
          If any significant feelings or awareness came up, jot them down in your journal before jumping back into your day."
        />
        <TileComponent
          imageSrc="/images/dnm.png"
          title="‘Do nothing’ meditation"
          description="Pause. Stop whatever you’re doing and just pause.
          Breathe. Even if all you have time for is a deep inhale and a slow exhale, that’s a very potent moment.
          Repeat this type of momentary break throughout the day, as often as needed."
        />
        <TileComponent
          imageSrc="/images/nim.png"
          title="Nature-inspired meditation"
          description="“You may not have time for a walk but you can look up at the sky for a moment as you walk out of the house, and you can watch a tree branch or a shrub or a leaf moving with the wind,” says Kanzer. “Doing so reminds us that a natural ebb and flow is available to us as well.” 
          Repeat this type of momentary break throughout the day, as often as needed."
        />
        {/* Add more TileComponents as needed */}
      </div>
    </div>
  );
};

export default MeditationExercisesPage;