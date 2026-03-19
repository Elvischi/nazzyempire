import React from 'react';
import videobg from '../images/bg.mp4';
import '../index.css';
import Navbar from '../nav';

function Header() {
  return (
    <div className="header">
      <video src={videobg} autoPlay loop muted />
      <div className="headerContent">
        <Navbar />
        <h6 className="Est">E S T. 2024</h6>
        <h1 className="headertittle text-center">NAZZY EMPIRE TATTOO</h1>
        <p className="headerwords text-center">
          Established in the late summer of 2024 it was the first licensed
          <br />
          <span className="text-center">
            tattoo studio in the borough of Bromley.
          </span>
        </p>
        <div>
          <button className="headerBtn px-6 py-3 w-[320px] text-center hover:bg-gray-300">
            BOOK NOW
          </button>
        </div>
      </div>
    </div>
  );
}
export default Header;