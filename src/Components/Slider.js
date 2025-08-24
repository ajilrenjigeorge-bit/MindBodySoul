import React from 'react'
import "./Slider.css"
import { Parallax } from "react-parallax";
import City from "./images/11.jpg";

function Slider1() {
    return (
      <div className="App">
  
        <Parallax strength={300}  bgImage={City}>
          <div className="content">
          <div>
            <section className='container'>
            <br/>
            <br/>
        <h1 style={{color:'white'}}>TESTIMONIALS</h1>
                <div className='slider-wrapper'>
                    <div className='slider'>
                        <img alt='' id='img1' src='https://i.pinimg.com/736x/ad/c1/86/adc1866015cfab436932fb2901a9e132.jpg'></img>
                        <img alt='' id='img2' src='https://i.pinimg.com/736x/3a/af/61/3aaf6180c6880370afd90fddaa62c876.jpg'></img>
                        <img alt='' id='img3' src='https://i.pinimg.com/736x/87/86/88/87868805390d01d19c622521a604cebc.jpg'></img>
                        <img alt='' id='img4' src='https://i.pinimg.com/736x/97/e1/ac/97e1ac408f8479623f4d6087b56639b1.jpg'></img>
                    </div>
                    <div className='slider-nav'>
                        <a href='#slide-1'> </a>
                        <a href='#slide-2'> </a>
                        <a href='#slide-3'> </a>
                        <a href='#slide-4'> </a>
                    </div>
                </div>
        </section>
        </div>
        </div>
      </Parallax>
    </div>
    )
    }

export default Slider1