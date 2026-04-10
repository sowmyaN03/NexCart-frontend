/**
 * API Configuration
 * Update the API_BASE_URL to match your backend server.
 * During development we set the base to an empty string so that
 * requests go through the Vite dev server proxy and avoid CORS.
 * In production you can set VITE_API_BASE_URL in your .env files.
 */

const getBaseUrl = () => {
  // use environment variable if provided
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  if (envUrl) {
    return envUrl;
  }
  // during dev, proxy through vite server
  if (import.meta.env.DEV) {
    return '';
  }
  // default for production (adjust as needed)
  return 'http://localhost:9090';
};

export const API_CONFIG = {
  BASE_URL: getBaseUrl(),

  // API Endpoints
  ENDPOINTS: {
    // Authentication
    // the backend returns { role, username, message } on login
    AUTH_LOGIN: '/api/auth/login',
    AUTH_LOGOUT: '/api/auth/logout',
    // legacy admin auth paths (redirect to same server)
    ADMIN_LOGIN: '/admin/login',
    ADMIN_LOGOUT: '/admin/logout',
    
// Products
    GET_PRODUCTS: '/api/products',
    ADD_PRODUCT: '/admin/products/add',
    DELETE_PRODUCT: '/admin/products/delete',
    UPDATE_PRODUCT: '/admin/products/update',
    
    // Users
    GET_USERS: '/api/users',
    GET_USER_BY_ID: '/admin/users/getById',
    MODIFY_USER: '/admin/users/modify',
    
    // Orders (Customer)
    GET_USER_ORDERS: '/api/orders',
    
    // Business Reports
    BUSINESS_OVERALL: '/admin/business/overall',
    BUSINESS_DAILY: '/admin/business/daily',
    BUSINESS_MONTHLY: '/admin/business/monthly',
    BUSINESS_YEARLY: '/admin/business/yearly',
    // Payments
    PAYMENT_CREATE: '/api/payment/create',
    PAYMENT_VERIFY: '/api/payment/verify',
  },
  
  // Timeout for API calls (in milliseconds)
  TIMEOUT: 30000,
};

/**
 * Helper function to construct full API URL
 */
export const getApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

/**
 * Helper function to make API calls with error handling
 */
export const apiCall = async (endpoint, options = {}) => {
  const url = getApiUrl(endpoint);

  // automatically add authorization header if a token is stored
  const token = localStorage.getItem('token');
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  // Merge headers properly to avoid overriding Authorization header
  const mergedHeaders = {
    ...defaultHeaders,
    ...(options.headers || {}),
  };

  // Prepare fetch options with proper configuration
  const fetchOptions = {
    method: options.method || 'GET',
    headers: mergedHeaders,
    credentials: 'include', // Always include credentials for cookie srkupport
  };

  // Add other options but don't override method, headers, or credentials
  const { method: _method, headers: _headers, ...restOptions } = options;
  Object.assign(fetchOptions, restOptions);

  if (import.meta.env.DEV) {
    console.debug('[apiCall] Endpoint:', endpoint);
    console.debug('[apiCall] URL:', url);
    console.debug('[apiCall] Token stored:', !!token);
    console.debug('[apiCall] Authorization header:', mergedHeaders.Authorization ? 'YES' : 'NO');
    if (token) {
      console.debug('[apiCall] Token preview:', token.substring(0, 20) + '...');
    }
    console.debug('[apiCall] Full headers:', mergedHeaders);
    console.debug('[apiCall] Fetch options:', fetchOptions);
  }

  try {
    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      const errorText = await response.text();
      if (import.meta.env.DEV) {
        console.debug(`[apiCall] ${response.status} response body:`, errorText);
      }
      const apiError = new Error(`API Error: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ''}`);
      apiError.status = response.status;
      apiError.statusText = response.statusText;
      apiError.body = errorText;
      apiError.endpoint = endpoint;
      apiError.url = url;
      throw apiError;
    }

    // assume JSON by default; caller may parse manually if different
    return await response.json();
  } catch (error) {
    console.error(`Error calling ${endpoint}:`, error);
    throw error;
  }
};

// helper when backend returns plain text (order IDs, etc.)
export const apiCallText = async (endpoint, options = {}) => {
  const url = getApiUrl(endpoint);
  const token = localStorage.getItem('token');
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  // Merge headers properly to avoid overriding Authorization header
  const mergedHeaders = {
    ...defaultHeaders,
    ...(options.headers || {}),
  };

  // Prepare fetch options with proper configuration
  const fetchOptions = {
    method: options.method || 'GET',
    headers: mergedHeaders,
    credentials: 'include', // Always include credentials for cookie support
  };

  // Add other options but don't override method, headers, or credentials
  const { method: _method, headers: _headers, ...restOptions } = options;
  Object.assign(fetchOptions, restOptions);

  if (import.meta.env.DEV) {
    console.debug('[apiCallText] Endpoint:', endpoint);
    console.debug('[apiCallText] Authorization header:', mergedHeaders.Authorization ? 'YES' : 'NO');
  }

  try {
    const response = await fetch(url, fetchOptions);
    if (!response.ok) {
      const errorText = await response.text();
      if (import.meta.env.DEV) {
        console.debug(`[apiCallText] ${response.status} response:`, errorText);
      }
      const apiError = new Error(`API Error: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ''}`);
      apiError.status = response.status;
      apiError.statusText = response.statusText;
      apiError.body = errorText;
      apiError.endpoint = endpoint;
      apiError.url = url;
      throw apiError;
    }
    return await response.text();
  } catch (error) {
    console.error(`Error calling ${endpoint} (text):`, error);
    throw error;
  }
};
