import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_CONFIG } from '../config/apiConfig';
import '../assets/styles.css';

function UserLogin() {
  const [theme, setTheme] = useState('light');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  // Load theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setTheme('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    console.log('Toggle clicked, current theme:', theme);
    const newTheme = theme === 'light' ? 'dark' : 'light';
    console.log('Setting theme to:', newTheme);
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    console.log('data-theme attribute now:', document.documentElement.getAttribute('data-theme'));
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const resp = await axios.post(
        `${API_CONFIG.BASE_URL}/api/auth/login`,
        formData,
        {
          headers: {
            'Content-Type': 'application/json'
          },
          withCredentials: true
        }
      );

      // backend returns { message, role, username, token, ... }
      // debug login response body
      console.debug('login response data:', resp.data);
      
      // extract known fields (token may be called: token, accessToken, jwt, jwtToken, authToken, tokenString, etc.)
      const { role, username, token, accessToken, jwt, jwtToken, authToken, tokenString } = resp.data;
      const authTokenValue = token || accessToken || jwt || jwtToken || authToken || tokenString;
      
      // save for later usage
      if (role) {
        console.debug('storing userRole:', role);
        localStorage.setItem('userRole', role);
      }
      if (username) {
        console.debug('storing username:', username);
        localStorage.setItem('username', username);
      }
      if (authTokenValue) {
        console.debug('storing auth token (first 20 chars):', authTokenValue.substring(0, 20) + '...');
        localStorage.setItem('token', authTokenValue);
        // verify token was stored
        const storedToken = localStorage.getItem('token');
        console.debug('token stored and retrieved:', !!storedToken, 'length:', storedToken?.length);
      } else {
        console.warn('No auth token found in login response. Available fields:', Object.keys(resp.data));
        console.warn('Expected one of: token, accessToken, jwt, jwtToken, authToken, tokenString');
      }

      // Skip session verification - it will be done on protected pages
      // The token is stored and will be used for subsequent API calls
      console.debug('Token stored successfully, proceeding to redirect');

      if (role === 'ADMIN') {
        console.debug('Redirecting to admin dashboard');
        navigate('/admin/dashboard', { replace: true });
      } else {
        console.debug('Redirecting to home page');
        navigate('/home', { replace: true });
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-wrapper">

        <div className="theme-toggle">
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>

        <h1 className="form-title">Sign In</h1>
        <p className="form-subtitle">
          Welcome back! Please login to your account
        </p>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="username">
              Username
            </label>
            <div className="input-icon-wrapper">
              <span className="input-icon">👤</span>
              <input
                type="text"
                id="username"
                className="form-input with-icon"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <div className="input-icon-wrapper">
              <span className="input-icon">🔒</span>
              <input
                type="password"
                id="password"
                className="form-input with-icon"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="login-link">
          New user? <Link to="/register">Register here</Link>
        </p>

      </div>
    </div>
  );
}

export default UserLogin;
