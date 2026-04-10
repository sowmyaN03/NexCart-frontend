import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import { API_CONFIG, apiCall } from "../config/apiConfig";
import "../assets/styles.css";

const ViewUserPage = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const isAdminRole = () => {
    const role = String(localStorage.getItem("userRole") || "").toUpperCase();
    return role === "ADMIN" || role === "ROLE_ADMIN";
  };

  useEffect(() => {
    if (!isAdminRole()) {
      navigate("/admin/login", { replace: true });
    }
  }, [navigate]);

  const normalizeUserResponse = (data) => data?.user || data?.data || data;
  const extractUsersArray = (usersResponse) => {
    if (Array.isArray(usersResponse)) return usersResponse;
    if (Array.isArray(usersResponse?.data)) return usersResponse.data;
    if (Array.isArray(usersResponse?.users)) return usersResponse.users;
    if (Array.isArray(usersResponse?.content)) return usersResponse.content;
    if (Array.isArray(usersResponse?.results)) return usersResponse.results;

    const candidate = Object.values(usersResponse || {}).find(
      (value) => Array.isArray(value) && value.every((item) => item && typeof item === "object")
    );
    return Array.isArray(candidate) ? candidate : [];
  };

  const fetchUserById = async (id) => {
    const safeId = encodeURIComponent(id);
    const attempts = [
      {
        endpoint: `${API_CONFIG.ENDPOINTS.GET_USER_BY_ID}?userId=${safeId}`,
        options: { method: "GET" },
      },
      {
        endpoint: `${API_CONFIG.ENDPOINTS.GET_USER_BY_ID}?userid=${safeId}`,
        options: { method: "GET" },
      },
      {
        endpoint: `${API_CONFIG.ENDPOINTS.GET_USER_BY_ID}?id=${safeId}`,
        options: { method: "GET" },
      },
      {
        endpoint: `${API_CONFIG.ENDPOINTS.GET_USER_BY_ID}/${safeId}`,
        options: { method: "GET" },
      },
      {
        endpoint: API_CONFIG.ENDPOINTS.GET_USER_BY_ID,
        options: { method: "POST", body: JSON.stringify({ userId: id }) },
      },
      {
        endpoint: API_CONFIG.ENDPOINTS.GET_USER_BY_ID,
        options: { method: "POST", body: JSON.stringify({ id }) },
      },
    ];

    let lastError = null;
    for (const attempt of attempts) {
      try {
        return await apiCall(attempt.endpoint, attempt.options);
      } catch (err) {
        lastError = err;
        if (err?.status && ![400, 405, 415].includes(err.status)) {
          break;
        }
      }
    }

    // Fallback: if backend doesn't expose getbyid with expected method,
    // fetch users list and resolve user by ID on frontend.
    try {
      const usersResponse = await apiCall(API_CONFIG.ENDPOINTS.GET_USERS, {
        method: "GET",
      });
      const users = extractUsersArray(usersResponse);
      const matchedUser = users.find((u) => {
        const uid = u?.userId ?? u?.id;
        return Number(uid) === Number(id);
      });
      if (matchedUser) {
        return matchedUser;
      }
      throw new Error(`User with ID ${id} not found`);
    } catch (fallbackError) {
      throw fallbackError || lastError || new Error("Unable to fetch user details");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAdminRole()) {
      setError("Admin access required. Please login with an ADMIN account.");
      navigate("/admin/login", { replace: true });
      return;
    }

    const parsedUserId = parseInt(userId, 10);
    if (Number.isNaN(parsedUserId)) {
      setError("Please enter a valid User ID");
      return;
    }

    setLoading(true);
    setError(null);
    setUser(null);

    try {
      const data = await fetchUserById(parsedUserId);
      const normalizedUser = normalizeUserResponse(data);
      if (!normalizedUser || typeof normalizedUser !== "object") {
        throw new Error("Invalid user response from server");
      }

      setUser(normalizedUser);
    } catch (err) {
      if (err?.status === 403) {
        setError("Admin access required. Please login with an ADMIN account.");
      } else {
        setError(err.message || "Error: Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate("/admin/dashboard");
  };

  return (
    <div className="page-container">
      <AdminHeader showBackButton onBack={handleBack} />

      <main className="page-content">
        <div className="feature-card">
          <div className="feature-header">
            <h1>View User Details</h1>
            <p className="feature-subtitle">Fetch and display details of a specific user</p>
          </div>

          {!user && !error && (
            <form onSubmit={handleSubmit} className="feature-form">
              <div className="form-group">
                <label htmlFor="userId">User ID</label>
                <input
                  type="number"
                  id="userId"
                  placeholder="Enter User ID"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  required
                />
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={handleBack}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? "Fetching..." : "Get User Details"}
                </button>
              </div>
            </form>
          )}

          {error && (
            <div className="error-section">
              <div className="error-icon">!</div>
              <h2>Error</h2>
              <p>{error}</p>
              <div className="form-actions">
                <button
                  className="btn-primary"
                  onClick={() => {
                    setError(null);
                    setUserId("");
                  }}
                >
                  Try Again
                </button>
                <button className="btn-secondary" onClick={handleBack}>
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}

          {user && (
            <div className="user-details-section">
              <div className="user-profile-card">
                <div className="user-avatar">{user.username?.charAt(0).toUpperCase() || "U"}</div>
                <h2>User Details</h2>
                <div className="user-info-grid">
                  <div className="info-item">
                    <label>User ID</label>
                    <span>{user.userId ?? user.id ?? "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Username</label>
                    <span>{user.username || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Email</label>
                    <span>{user.email || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Role</label>
                    <span className="role-badge">{user.role || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Created At</label>
                    <span>{user.createdAt ? new Date(user.createdAt).toLocaleString() : "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <label>Updated At</label>
                    <span>{user.updatedAt ? new Date(user.updatedAt).toLocaleString() : "N/A"}</span>
                  </div>
                </div>
              </div>
              <div className="form-actions">
                <button
                  className="btn-primary"
                  onClick={() => {
                    setUser(null);
                    setUserId("");
                  }}
                >
                  View Another User
                </button>
                <button className="btn-secondary" onClick={handleBack}>
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ViewUserPage;
