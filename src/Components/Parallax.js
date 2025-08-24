import "./Parallax.css";
import "./Cards.css";
import { Parallax } from "react-parallax";
import City from "./images/24.jpg";


function App() {
  return (
    <div className="App">
<Parallax strength={300}  bgImage={City}>
        <div className="content">
        <div>
          <section>
            <div className='container'>
              <h1 style={{color:'#fff', fontFamily:'Sans-serif', margin: '20px 0', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)', fontSize: '30px', textAlign: 'center', letterSpacing: '2px'}}>EXPLORE THE DIFFERENT HEALTH SECTIONS</h1> 
              <div className='cards'>
                <div className='card1'>
                <h3>Physical Health Section</h3>
                  <button className='btn' onClick={() => window.location.href="./physical"}>Explore</button>
                </div>
                <div className='card2'>
                  <h3>Mental Health Section</h3>
                  <button className='btn' onClick={() => window.location.href="./mental"}>Explore</button>
                </div>
                <div className='card3'>
                  <h3>Sexual Health Section</h3>
                  <button className='btn' onClick={() => window.location.href="./sexual"}>Explore</button>
                </div>
              </div>
            </div>
          </section>
        </div>
        </div>
      </Parallax>
    </div>
  );
}

export default App;