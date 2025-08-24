import React from 'react'
import "./Footer.css";
// import MDBIcon from 'mdb-react-ui-kit';
import { FaDiscord,FaInstagram,FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer>
           {/* <section className='mb-4' style={{color:'#dfb6b2'}}>
            <div class='desc'>
            <h2>MindBodySoul</h2>

          <p>
          Enhance your lifestyle by choosing healthy alternatives.
          </p>
          </div>
        </section> */}
        {/* <div className='container grid grid-four-column'>
            <h3 style={{fontSize:"20px"}}>MindBodySoul</h3>
            <p>Enhance your lifestyle by choosing healthy alternatives.</p>
        </div> */}
        <div className='footer-subscribe'>
            <h3>Subscribe to get important updates</h3>
            <form action="#">
                <input type="email" placeholder='Your e-mail'/>
                <input type="Submit" placeholder='Subscribe'/>
            </form>
        </div>
        <br/>
        <br/>
        <div className='footer-social'>
        <section className='d-flex justify-content-center justify-content-lg-between p-4 border-bottom' style={{color:'#dfb6b2'}}>
          <span>Get connected with us on social networks:</span>
        <div className='footer-social-icons'>
                <div>
                    <FaDiscord className="icons"/>
                </div>
                <div>
                    <FaInstagram className="icons"/>
                </div>
                <div>
                    <FaYoutube className="icons"/>
               </div>
        </div>
                    <p>Call Us</p>
                    <a href=''>+91 3452787792</a>
      </section>
                
        </div>
        <div className='footer-bottom--section'>
                    <hr/>
        <div className='text-center' style={{color:'#dfb6b2'}}>
        © 2023 Copyright@
        <a className='white' href=''>
           MindBodySoul
        </a>
        .All Rights Reserved
        <br/>
        <br/>
        <a className='pp' href='' style={{color:'#dfb6b2'}}>Privacy Policy</a>
        |
        <a className='c' href='' style={{color:'#dfb6b2'}}>Cookies</a>
        |
        <a className='tc' href='' style={{color:'#dfb6b2'}}>Terms & Conditions</a>
      </div>
        </div>
    </footer>
  )
}

export default Footer;