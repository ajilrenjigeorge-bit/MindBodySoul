import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import SignUp from './Components/signup_component.js';
// import Login from './Components/login_component.js'
import MentalHealth from './Components/MentalHealth';  
import MeditationExercisesPage from './Components/MeditationExercisesPage';  
import SleepWaterTracker from './Components/SleepWaterTracker';  
import Home from './Home';
import Physical from './Components/physical.js';
import Diet from './Components/Diet';
import Breakfast from './Components/Breakfast.js';
import Lunch from './Components/Lunch.js';
import Snacks from './Components/Snacks.js';
import Dinner from './Components/Dinner.js';
import ExercisePage from './Components/ExercisePage.js';
import Leg from './Components/Leg.js';
import Leg135 from './Components/Leg135.js';
import Leg246 from './Components/Leg246.js';
import Yoga from './Components/Yoga.js';
import Yoga135 from './Components/Yoga135.js';
import Yoga246 from './Components/Yoga246.js';
import Leg7 from './Components/Leg7.js';
import Yoga7 from './Components/Yoga7.js';
import Mental from './Components/mental.js';
import Sexual from './Components/sexual.js';
import Gender from './Components/Gender.js';
import Bisexual from './Components/Bisexual.js';
import Trans from './Components/Trans.js';
import SexEducation from './Components/SexEducation.js';
import Sounds from './Components/Sounds.js';
import Profile from './Components/Profile.js';
import Faq from './Components/Faq.js';
import Progress from './Components/Progress.js';
import MContact from './Components/MContact.js';
import SContact from './Components/SContact.js';
import PContact from './Components/PContact.js';
import MenstrualCalendar from './Components/MenstrualCalendar.js';
import NewAboutUs from './Components/NewAboutUs.js';
import Extime from './Components/Extime.js';
import WITchart from './Components/WITchart.js';
import STchart from './Components/STchart.js';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        {/* <Route path="/login_component" element={<Login/>} /> */}
        <Route path="/Home" element={<Home/>} />
        <Route path="/physical" element={<Physical/>} />
        <Route path="/mental-health" element={<MentalHealth />} />
        <Route path="/MeditationExercisesPage" element={<MeditationExercisesPage />} />
        <Route path="/SleepWaterTracker" element={<SleepWaterTracker />} />
        <Route path="/Diet" element={<Diet/>} />
        <Route path="/Breakfast" element={<Breakfast/>} />
        <Route path="/Lunch" element={<Lunch/>} />
        <Route path="/Snacks" element={<Snacks/>} />
        <Route path="/Dinner" element={<Dinner/>} />
        <Route path="/ExercisePage" element={<ExercisePage/>}/>
        <Route path="/category/Leg" element={<Leg/>} />
        <Route path="/Leg135" element={<Leg135/>} />
        <Route path="/Leg246" element={<Leg246/>} />
        <Route path="/category/Yoga" element={<Yoga/>} />
        <Route path="/Yoga135" element={<Yoga135/>} />
        <Route path="/Yoga246" element={<Yoga246/>} />
        <Route path="/Leg7" element={<Leg7/>} />
        <Route path="/Yoga7" element={<Yoga7/>} />
        <Route path="/mental" element={<Mental/>} />
        <Route path="/sexual" element={<Sexual/>} />
        <Route path="/gender" element={<Gender/>} />
        <Route path="/Bisexual" element={<Bisexual/>} />
        <Route path="/Trans" element={<Trans/>} />
        <Route path="/SexEducation" element={<SexEducation/>}/>
        <Route path="/Sounds" element={<Sounds/>}/>
        <Route path="/Profile" element={<Profile/>}/>
        <Route path="/faq" element={<Faq/>}/>
        <Route path="/Progress" element={<Progress/>}/>
        <Route path="/MContact" element={<MContact/>}/>
        <Route path="/SContact" element={<SContact/>}/>
        <Route path="/PContact" element={<PContact/>}/>
        <Route path="/MenstrualCalendar" element={<MenstrualCalendar/>}/>
        <Route path="/new-about" element={<NewAboutUs/>}/>
        <Route path="/Extime" element={<Extime/>}/>
        <Route path="/WITchart" element={<WITchart/>}/>
        <Route path="/STchart" element={<STchart/>}/>
      </Routes>
    </Router>
  );
};

export default App;