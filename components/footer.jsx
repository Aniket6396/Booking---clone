import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-column">
          <h3>Booking.com</h3>
          <p>Book hotels, flights, and more.</p>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <a href="#">Contact Us</a>
          <a href="#">Safety Resource Center</a>
          <a href="#">Cancellation Options</a>
        </div>

        <div className="footer-column">
          <h4>Discover</h4>
          <a href="#">Genius loyalty program</a>
          <a href="#">Seasonal deals</a>
          <a href="#">Travel articles</a>
          <a href="#">Booking.com for Business</a>
        </div>

        <div className="footer-column">
          <h4>About</h4>
          <a href="#">About Booking.com</a>
          <a href="#">Careers</a>
          <a href="#">Press Center</a>
          <a href="#">Investor Relations</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Booking Clone. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;