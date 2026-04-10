import React, { useState, useEffect } from 'react';
import { API_CONFIG, apiCall } from '../config/apiConfig';
import './UserManagement.css';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    username: '',
    email: '',
    role: 'USER',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = API_CONFIG.BASE_URL;

  useEffect(() => {
    fetchUsers();
  }, []);

const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Debug token before request
      const token = localStorage.getItem('token');
      console.debug('UserManagement.fetchUsers - token:', token ? `exists (${token.length} chars)` : 'MISSING');
      
      const data = await apiCall(API_CONFIG.ENDPOINTS.GET_USERS);
      setUsers(Array.isArray(data) ? data : data.data || []);
      console.debug('UserManagement - fetched', (Array.isArray(data) ? data.length : 0), 'users');
    } catch (error) {
      const token = localStorage.getItem('token');
      console.error('Could not fetch users. Token exists:', !!token, 'Error:', error);
      
      if (error.message && error.message.includes('401')) {
        setError('Authentication required. Please log in again.');
      } else if (error.message && error.message.includes('403')) {
        setError('Admin access required to view users. Token: ' + (token ? 'YES' : 'NO'));
      } else {
        setError('Failed to load users. Please try again.');
      }
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setFormData({
      userId: user.userId || user.id,
      username: user.username,
      email: user.email,
      role: user.role || 'USER',
    });
    setShowEditForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.username || !formData.email) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      await apiCall(API_CONFIG.ENDPOINTS.MODIFY_USER, {
        method: 'PUT',
        body: JSON.stringify({
          userId: parseInt(formData.userId),
          username: formData.username,
          email: formData.email,
          role: formData.role,
        }),
      });
      setSuccess('User updated successfully!');
      setShowEditForm(false);
      setSelectedUser(null);
      fetchUsers();
    } catch (error) {
      setError(error.message || 'Error updating user');
    }
  };

  const handleViewUser = async (userId) => {
    try {
      const user = await apiCall(API_CONFIG.ENDPOINTS.GET_USER_BY_ID, {
        method: 'POST',
        body: JSON.stringify({ userId }),
      });
      setSelectedUser(user);
      setFormData({
        userId: user.userId || user.id,
        username: user.username,
        email: user.email,
        role: user.role || 'USER',
      });
    } catch (error) {
      setError('Error fetching user details: ' + error.message);
    }
  };

  return (
    <div className="user-management">
      <div className="user-header">
        <h2>User Management</h2>
        {selectedUser && (
          <button
            className="close-btn"
            onClick={() => {
              setSelectedUser(null);
              setShowEditForm(false);
            }}
          >
            ❌ Close Details
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="user-container">
        <div className={`users-list-section ${selectedUser ? 'with-details' : ''}`}>
          <h3>All Users ({users.length})</h3>
          {loading ? (
            <p className="loading">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="no-data">No users found</p>
          ) : (
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.userId || user.id}>
                      <td>{user.userId || user.id}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge role-${user.role?.toLowerCase() || 'user'}`}>
                          {user.role || 'USER'}
                        </span>
                      </td>
                      <td>
                        <button
                          className="action-btn view-btn"
                          onClick={() => handleSelectUser(user)}
                        >
                          ✏️ Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {selectedUser && showEditForm && (
          <div className="edit-user-form">
            <h3>Edit User Details</h3>
            <form onSubmit={handleUpdateUser}>
              <div className="form-group">
                <label htmlFor="userId">User ID</label>
                <input
                  id="userId"
                  type="text"
                  name="userId"
                  value={formData.userId}
                  disabled
                  className="disabled-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="username">Username *</label>
                <input
                  id="username"
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Enter username"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                >
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                  <option value="MODERATOR">MODERATOR</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  💾 Save Changes
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setShowEditForm(false);
                    setSelectedUser(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;
