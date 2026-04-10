import React from "react";
import "../assets/styles.css";

const AdminFooter = () => {
  return (
    <footer className="admin-footer">
      <div className="admin-footer-content">
        <div className="admin-footer-left">
          <h3>NexCart</h3>
          <p>Next-Gen Commerce Starts Here</p>
        </div>
        <div className="admin-footer-links">
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
      <div className="admin-footer-bottom">
        <p>&copy; 2026 NexCart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default AdminFooter;
