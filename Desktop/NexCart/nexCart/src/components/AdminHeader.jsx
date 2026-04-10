import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles.css";

const AdminHeader = ({ showBackButton = false, onBack, username = "Admin", onLogout }) => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  useEffect(() => {
    document.body.classList.add("admin-body");
    return () => {
      document.body.classList.remove("admin-body");
    };
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    navigate("/admin/dashboard");
  };

  const handleLogoClick = () => {
    navigate("/admin/dashboard");
  };

  return (
    <header className="header admin-header">
      <div className="admin-header-topbar" />
      <div className="header-content admin-header-content">
        <div className="logo admin-logo" onClick={handleLogoClick}>
          <img
            src="/logo.png"
            alt="NexCart logo"
            className="logo-img"
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.display = "none";
            }}
          />
          <span className="logo-text">NexCart</span>
        </div>

        <div className="header-actions admin-header-actions">
          <button className="admin-theme-btn" onClick={toggleTheme} type="button" title="Toggle theme">
            {theme === "light" ? "\u263E" : "\u2600"}
          </button>
          {showBackButton ? (
            <button className="admin-back-btn" onClick={handleBack} type="button">
              {"<- Back to Dashboard"}
            </button>
          ) : (
            <>
              <span className="admin-username-pill">{username}</span>
              <button className="admin-logout-btn" onClick={onLogout} type="button">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
