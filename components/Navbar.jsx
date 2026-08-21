import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">


      <div className="logo">
        Booking.com
      </div>

      <div className="nav-menu">
        <a href="#">Stays</a>
        <a href="#">Flights</a>
        <a href="#">Car rentals</a>
        <a href="#">Attractions</a>
        <a href="#">Airport taxis</a>
      </div>

      <div className="nav-right">
        <button className="language">🌐 INR</button>
        <button className="register">Register</button>
        <button className="login">Sign in</button>
      </div>

    </nav>
  );
}

export default Navbar;