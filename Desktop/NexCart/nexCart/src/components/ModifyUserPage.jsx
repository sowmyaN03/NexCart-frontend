import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import { API_CONFIG, apiCall } from "../config/apiConfig";
import "../assets/styles.css";

const normalizeRole = (role) => {
  if (!role) return "USER";
  const upper = String(role).toUpperCase();
  return upper === "CUSTOMER" ? "USER" : upper;
};

const ModifyUserPage = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [userDetails, setUserDetails] = useState(null);
  const [updated, setUpdated] = useState(false);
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

    // Fallback: if backend getbyid method/path differs, resolve user from users list.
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

  const updateUser = async (payload) => {
    const attempts = [
      {
        endpoint: API_CONFIG.ENDPOINTS.MODIFY_USER,
        options: { method: "PUT", body: JSON.stringify(payload) },
      },
      {
        endpoint: API_CONFIG.ENDPOINTS.MODIFY_USER,
        options: { method: "POST", body: JSON.stringify(payload) },
      },
      {
        endpoint: API_CONFIG.ENDPOINTS.MODIFY_USER,
        options: { method: "PATCH", body: JSON.stringify(payload) },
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

    throw lastError || new Error("Unable to update user");
  };

  const handleFetchUser = async (e) => {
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

    try {
      const data = await fetchUserById(parsedUserId);
      const normalizedUser = normalizeUserResponse(data);
      if (!normalizedUser || typeof normalizedUser !== "object") {
        throw new Error("Invalid user response from server");
      }

      setUpdated(false);
      setUserDetails(normalizedUser);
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

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!isAdminRole()) {
      setError("Admin access required. Please login with an ADMIN account.");
      navigate("/admin/login", { replace: true });
      return;
    }
    setLoading(true);
    setError(null);

    const formData = new FormData(e.target);
    const username = formData.get("username");
    const email = formData.get("email");
    const role = normalizeRole(formData.get("role"));
    const parsedUserId = parseInt(userId, 10);

    try {
      const data = await updateUser({
        userId: parsedUserId,
        username,
        email,
        role,
      });

      const normalizedUser = normalizeUserResponse(data);
      setUserDetails(normalizedUser);
      setUpdated(true);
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
            <h1>Modify User</h1>
            <p className="feature-subtitle">Update user details and manage roles</p>
          </div>

          {!userDetails && !error && (
            <form onSubmit={handleFetchUser} className="feature-form">
              <div className="form-group">
                <label htmlFor="userId">User ID</label>
                <input
                  type="number"
                  id="userId"
                  placeholder="Enter User ID to modify"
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
                  {loading ? "Fetching..." : "Get User"}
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
                    setUserDetails(null);
                    setUserId("");
                    setUpdated(false);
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

          {userDetails && !updated && (
            <form onSubmit={handleUpdateUser} className="feature-form">
              <div className="user-profile-mini">
                <div className="user-avatar">{userDetails.username?.charAt(0).toUpperCase() || "U"}</div>
                <span>Editing: {userDetails.username || "N/A"}</span>
              </div>

              <div className="form-group">
                <label htmlFor="userIdReadOnly">User ID</label>
                <input
                  type="text"
                  id="userIdReadOnly"
                  value={userId}
                  readOnly
                  className="input-readonly"
                />
              </div>

              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  defaultValue={userDetails.username}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" defaultValue={userDetails.email} required />
              </div>

              <div className="form-group">
                <label htmlFor="role">Role</label>
                <select id="role" name="role" defaultValue={normalizeRole(userDetails.role)}>
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setUserDetails(null);
                    setUserId("");
                    setUpdated(false);
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? "Updating..." : "Update User"}
                </button>
              </div>
            </form>
          )}

          {updated && (
            <div className="success-section">
              <div className="success-icon">OK</div>
              <h2>User Updated Successfully!</h2>
              <div className="user-details-section">
                <div className="user-profile-card">
                  <div className="user-info-grid">
                    <div className="info-item">
                      <label>User ID</label>
                      <span>{userDetails?.userId ?? userDetails?.id ?? "N/A"}</span>
                    </div>
                    <div className="info-item">
                      <label>Username</label>
                      <span>{userDetails?.username || "N/A"}</span>
                    </div>
                    <div className="info-item">
                      <label>Email</label>
                      <span>{userDetails?.email || "N/A"}</span>
                    </div>
                    <div className="info-item">
                      <label>Role</label>
                      <span className="role-badge">{normalizeRole(userDetails?.role)}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-actions">
                <button
                  className="btn-primary"
                  onClick={() => {
                    setUpdated(false);
                    setUserDetails(null);
                    setUserId("");
                  }}
                >
                  Modify Another User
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

export default ModifyUserPage;
