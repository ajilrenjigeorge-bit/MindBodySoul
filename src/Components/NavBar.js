import React from 'react';
import { Link } from 'react-router-dom';
import "./NavBar.css";
function NavBar() {
    return (
        <>
            <nav>
                <a href="index.html">
                    <img alt="" id="logo-89" width="60" height="60" viewBox="60 60 60 60" fill="none" src="https://i.pinimg.com/736x/8d/2b/52/8d2b52046599ccf616d93fe9ad7315dd.jpg"></img>
                </a>
                <div>
                    <ul id="navbar">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                        <li><Link to="/Progress">Progress</Link></li>
                        <li><Link to="/new-about">About</Link></li>
                        <li><Link to="/Profile">Profile</Link></li>
                    </ul>
                </div>
            </nav>
        </>
    )
}

export default NavBar;