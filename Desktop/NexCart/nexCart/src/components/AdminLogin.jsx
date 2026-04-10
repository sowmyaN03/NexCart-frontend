import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_CONFIG } from "../config/apiConfig";
import "../assets/styles.css";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required");
      return;
    }

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH_LOGIN}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const {
          role,
          username: loginUsername,
          token,
          accessToken,
          jwt,
          jwtToken,
          authToken,
          tokenString,
        } = data;
        const authTokenValue =
          token || accessToken || jwt || jwtToken || authToken || tokenString;

        // Prevent stale CUSTOMER token/header from being sent by admin pages.
        localStorage.removeItem("token");
        localStorage.removeItem("userRole");
        localStorage.removeItem("username");

        if (authTokenValue) {
          localStorage.setItem("token", authTokenValue);
        }
        if (role) {
          localStorage.setItem("userRole", role);
        }
        if (loginUsername) {
          localStorage.setItem("username", loginUsername);
        }

        const normalizedRole = String(role || "").toUpperCase();
        if (normalizedRole === "CUSTOMER" || normalizedRole === "USER") {
          navigate("/customerhome");
        } else if (normalizedRole === "ADMIN" || normalizedRole === "ROLE_ADMIN") {
          navigate("/admin/dashboard");
        } else {
          navigate("/admin"); // Redirect to a default page if role is unknown
        }
      } else {
        const errorMessage =
          data.error || "Something went wrong. Please try again.";
        throw new Error(errorMessage);
      }
    } catch (err) {
      setError(err.message || "Unexpected error occurred");
    }
  };

  return (
    <div className="page-layout">
      <div className="page-container1">
        <div className="form-container">
          <h1 className="form-title">Admin Login</h1>
          {error && <p className="error-message">{error}</p>}
          <form onSubmit={handleSignIn} className="form-content">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="Enter Admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter Admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <button type="submit" className="form-button">
              Enter As Admin
            </button>
          </form>
          <div className="form-footer">
            <a href="/" className="form-link">
              Not Admin? Login As USer ! 
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
