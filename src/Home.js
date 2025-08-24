import React from 'react';
import NavBar from './Components/NavBar';
import Header from './Components/Header';
import Parallax from './Components/Parallax';
import Slider from './Components/Slider1';
import Footer from './Components/Footer';

function Home() {

    return (
      <div className="Home">
        <NavBar/>
        <Header/>
        <Parallax/>
        <Slider/>
        <Footer/>
      </div>
    );
  }

export default Home