import React, { useState, useEffect } from 'react';

import Calendar from 'react-calendar'; 
import 'react-calendar/dist/Calendar.css';
import './MenstrualCalendar.css';
import axios from 'axios';

const MenstrualCalendar = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [periodLength, setPeriodLength] = useState('');
  const [cycleLength, setCycleLength] = useState('');
  const [ovulationDay, setOvulationDay] = useState(null);
  const [nextPeriodStart, setNextPeriodStart] = useState(null);
  const [nextPeriodEnd, setNextPeriodEnd] = useState(null);
  const [periodsFetched, setPeriodsFetched] = useState(false);
  const [periods, setPeriods] = useState([]); 
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetchPeriodDetails(); 
  }, []);

  useEffect(() => {
    calculateOvulationDay();
    calculateNextPeriod();
  }, [startDate, periodLength, cycleLength]);

  useEffect(() => {
    if (periodsFetched) {
      calculateOvulationDay();
      calculateNextPeriod();
    }
  }, [periodsFetched]);

  useEffect(() => {
    fetchNotes(); 
  }, []);

  const savePeriodDetails = async () => {
    const token = "mongodb+srv://ajilrenjigeorge:ajilrenji@cluster0.yd3cvcb.mongodb.net/?retryWrites=true&w=majority"
    try {
      await axios.post("http://localhost:5000/save-period-details", {
        startDate,
        endDate
      });
      alert('Period details saved successfully!');
      setPeriods(prevPeriods => [
        { startDate, endDate },
        ...prevPeriods
      ]);
      setStartDate(new Date(startDate));
      setEndDate(new Date(endDate));
    } catch (error) {
      console.error('Error saving period details:', error);
      alert('Failed to save period details. Please try again later.');
    }
  };

  const fetchPeriodDetails = async () => {
    try {
        const response = await axios.get("http://localhost:5000/get-period-details");
        const periods = response.data;
        if (periods.length > 0) {
            const latestPeriod = periods[0];
            setStartDate(new Date(latestPeriod.startDate));
            setEndDate(new Date(latestPeriod.endDate));
        }
    } catch (error) {
        console.error('Error fetching period details:', error);
    }
};

const saveNote = async () => {
  const token = "mongodb+srv://ajilrenjigeorge:ajilrenji@cluster0.yd3cvcb.mongodb.net/?retryWrites=true&w=majority"
  const date = document.getElementById('note-date').value;
  const note = document.getElementById('note-text').value;
  try {
    await axios.post("http://localhost:5000/save-note", {
      date: date, 
      note: note 
    });
    alert('Note saved successfully!');
    document.getElementById('note-date').value = '';
    document.getElementById('note-text').value = '';
    fetchNotes();
  } catch (error) {
    console.error('Error saving note:', error);
    alert('Failed to save note. Please try again later.');
  }
};

  const calculateOvulationDay = () => {
    const ovulationDate = new Date(startDate);
    ovulationDate.setDate(startDate.getDate() + 13); // Adjusted to 13 as ovulation occurs before the start of the period
    setOvulationDay(ovulationDate);
  };

  const calculateNextPeriod = () => {
    const nextPeriodStartDate = new Date(startDate);
    nextPeriodStartDate.setDate(startDate.getDate() + parseInt(periodLength, 10) + parseInt(cycleLength, 10));
    const nextPeriodEndDate = new Date(nextPeriodStartDate);
    nextPeriodEndDate.setDate(nextPeriodStartDate.getDate() + parseInt(periodLength, 10));
    setNextPeriodStart(nextPeriodStartDate);
    setNextPeriodEnd(nextPeriodEndDate);
  };

  const fetchNotes = async () => {
    try {
      const response = await axios.get("http://localhost:5000/get-notes");
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const handleViewChange = ({ activeStartDate }) => {
    // Refetch notes when the calendar view changes
    fetchNotes();
  };

  const handleDateClick = date => {
    const timezoneOffset = date.getTimezoneOffset() * 60000; // Get timezone offset in milliseconds
    const clickedDate = new Date(date.getTime() - timezoneOffset).toISOString().split('T')[0]; // Adjust the clicked date to match timezone offset
    console.log("Clicked date:", clickedDate);
    const noteForDate = notes.find(note => {
      const noteDate = new Date(note.date).toISOString().split('T')[0];
      console.log("Note date:", noteDate);
      return noteDate === clickedDate;
    });
    if (noteForDate) {
      alert(`Note for ${clickedDate}: ${noteForDate.note}`);
    }
  };  

  return (
    <div id="periods">
    <h1>Menstrual Calendar</h1>
    <br/>
    <h3>Embrace the Flow: Celebrating Womanhood.</h3>
    <div id="mainContainer">
      <div id="inputSection">
        <div>
          <label>Start Date:</label>
          <input type="date" value={startDate.toISOString().split('T')[0]} onChange={(e) => setStartDate(new Date(e.target.value))} />
        </div>
        <br/>
        <div>
          <label>End Date:</label>
          <input type="date" value={endDate.toISOString().split('T')[0]} onChange={(e) => setEndDate(new Date(e.target.value))} />
        </div>
        <br/>
        <div>
          <label>Period Length:</label>
          <input type="text" value={periodLength} onChange={(e) => setPeriodLength(e.target.value)} />
        </div>
        <br/>
        <div>
          <label>Cycle Length:</label>
          <input type="text" value={cycleLength} onChange={(e) => setCycleLength(e.target.value)} />
        </div>
        <br/>
        <button id='pbutton' onClick={savePeriodDetails}>Save</button>
      </div>

      <div id="calendarSection">
        <Calendar onClickDay={handleDateClick}
  tileClassName={({ date }) => {
    const isCurrentPeriod = (date >= startDate && date <= endDate) || date.toDateString() === startDate.toDateString();
    const isOvulationDay = date.toDateString() === ovulationDay?.toDateString();
    const isNextPeriod = date >= nextPeriodStart && date <= nextPeriodEnd;
    const isInFetchedPeriod = periods.some(period => {
      const periodStartDate = new Date(period.startDate);
      const periodEndDate = new Date(period.endDate);
      return date >= periodStartDate && date <= periodEndDate;
    });

    if (isCurrentPeriod || isInFetchedPeriod) {
      return 'red';
    } else if (isOvulationDay) {
      return 'Ovulation';
    } else if (isNextPeriod) {
      return 'pink';
    } else {
      return null;
    }
  }}
  tileContent={({ date }) => {
    if ((date >= startDate && date <= endDate) || date.toDateString() === startDate.toDateString()) {
      return null; 
    }
    return null;
  }}
/>
      </div>

      <div id="notesSection">
        <h2>Notes Section</h2>
        <div>
          <label>Date:</label>
          <input id="note-date" type="date"/>
        </div>
        <br/>
        <div>
          <label>Notes:</label>
          <textarea id="note-text" rows="4" cols="50"></textarea>
        </div>
        <br/>
        <button id='pbutton' onClick={saveNote}>Save Notes</button>
        {/* <button id='pbutton' onClick={fetchNoteForDate}>Fetch Note</button> */}
      </div>
    </div>
    </div>
  );
};

export default MenstrualCalendar;
