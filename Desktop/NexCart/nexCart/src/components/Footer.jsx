import React from 'react';
import '../assets/styles.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <h3>NexCart</h3>
          <p>Next-Gen Commerce Starts Here</p>
        </div>
        <div className="footer-links">
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 NexCart. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
