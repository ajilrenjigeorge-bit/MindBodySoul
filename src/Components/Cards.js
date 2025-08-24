import React from 'react'
import "./Cards.css"

const Cards = () => {
      return (
        <div>
          <section>
            <div className='container'>
              <h1>Choose from any of the one sections.</h1>
              <div className='cards'>
                
                <div className='card1'>
                  <h3>
                    Card 1
                  </h3>
                  <p>
                    Physical Health Section
                  </p>
                  <button className='btn'>Explore</button>
                </div>
                <div className='card2'>
                  <h3>
                    Card 2
                  </h3>
                  <p>
                    Mental Health Section
                  </p>
                  <button className='btn'>Explore</button>
                </div>
                <div className='card3'>
                  <h3>
                    Card 2
                  </h3>
                  <p>
                    Sexual Health Section
                  </p>
                  <button className='btn'>Explore</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )
    }

export default Cards