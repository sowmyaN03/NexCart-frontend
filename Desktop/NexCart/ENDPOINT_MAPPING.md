# 🔗 Frontend-Backend Endpoint Mapping

This document shows exactly how the frontend connects to the backend.

---

## 📡 Proxy Configuration (Development)

### Frontend Server
- **URL**: `http://localhost:5174` (or 5175)
- **Proxy rules** in `vite.config.js`:

| Frontend Request | Proxied To | Backend Expected |
|-----------------|-----------|------------------|
| `/api/*` | `http://localhost:9090/api/*` | Backend handles `/api/*` |
| `/admin/login` | `http://localhost:9090/admin/login` | Backend handles `/admin/login` |
| `/admin/logout` | `http://localhost:9090/admin/logout` | Backend handles `/admin/logout` |
| `/admin/products/*` | `http://localhost:9090/admin/products/*` | Backend handles `/admin/products/*` |
| `/admin/user/*` | `http://localhost:9090/admin/user/*` | Backend handles `/admin/user/*` |
| `/admin/business/*` | `http://localhost:9090/admin/business/*` | Backend handles `/admin/business/*` |

---

## 🔐 Authentication Headers

### All Backend Requests Include

```
Authorization: Bearer <JWT_TOKEN_FROM_LOGIN>
Content-Type: application/json
```

The token comes from:
1. User logs in → `POST /api/auth/login`
2. Backend returns response with `token` field
3. Frontend stores in `localStorage['token']`
4. Frontend sends with every subsequent request in Authorization header

---

## 📋 Exact Endpoint Mapping

### 1. LOGIN (Entry Point)

#### Frontend Code
```javascript
// UserLogin.jsx
axios.post(
  `${API_CONFIG.BASE_URL}/api/auth/login`,
  {username, password},
  {headers: {'Content-Type': 'application/json'}, withCredentials: true}
)
```

#### Backend Endpoint
```
POST /api/auth/login
```

#### Backend Input
```json
{
  "username": "string",
  "password": "string"
}
```

#### Backend Output (MUST include all)
```json
{
  "token": "jwt_token_string",
  "role": "ADMIN" or "USER",
  "username": "string",
  "message": "success message"
}
```

#### Frontend Actions
- Stores token: `localStorage['token'] = token`
- Stores role: `localStorage['userRole'] = role`
- Stores username: `localStorage['username'] = username`
- If role="ADMIN": Navigate to `/admin/dashboard`
- If role="USER": Navigate to `/home`

---

### 2. PRODUCTS ENDPOINTS

#### GET Products List
**Frontend**: 
```javascript
// ProductManagement.jsx line 40
const data = await apiCall(API_CONFIG.ENDPOINTS.GET_PRODUCTS);
// Expands to: GET /api/products
```

**Backend Endpoint**:
```
GET /api/products
Authorization: Bearer <token>
```

**Backend Output**:
```json
[
  {
    "productId": 1,
    "name": "Product Name",
    "description": "Description",
    "price": 99.99,
    "stock": 10,
    "categoryId": 1,
    "imageUrl": "http://..."
  }
]
```

#### ADD Product
**Frontend**:
```javascript
// ProductManagement.jsx line 82
await apiCall(API_CONFIG.ENDPOINTS.ADD_PRODUCT, {
  method: 'POST',
  body: JSON.stringify({name, description, price, stock, categoryId, imageUrl})
})
// Expands to: POST /admin/products/add
```

**Backend Endpoint**:
```
POST /admin/products/add
Authorization: Bearer <token>
Content-Type: application/json
```

**Backend Input**:
```json
{
  "name": "string",
  "description": "string",
  "price": 99.99,
  "stock": 10,
  "categoryId": 1,
  "imageUrl": "http://..."
}
```

**Backend Output**:
```json
{
  "success": true,
  "message": "Product added successfully"
}
```

#### DELETE Product
**Frontend**:
```javascript
// ProductManagement.jsx line 114
await apiCall(API_CONFIG.ENDPOINTS.DELETE_PRODUCT, {
  method: 'DELETE',
  body: JSON.stringify({productId: id})
})
// Expands to: DELETE /admin/products/delete
```

**Backend Endpoint**:
```
DELETE /admin/products/delete
Authorization: Bearer <token>
Content-Type: application/json
```

**Backend Input**:
```json
{
  "productId": 1
}
```

**Backend Output**:
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

### 3. USERS ENDPOINTS

#### GET Users List
**Frontend**:
```javascript
// UserManagement.jsx line 34
const data = await apiCall(API_CONFIG.ENDPOINTS.GET_USERS);
// Expands to: GET /api/users
```

**Backend Endpoint**:
```
GET /api/users
Authorization: Bearer <token>
```

**Backend Output**:
```json
[
  {
    "userId": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "USER" or "ADMIN",
    "createdAt": "2024-01-15",
    "updatedAt": "2024-01-20"
  }
]
```

#### GET User By ID
**Frontend**:
```javascript
// UserManagement.jsx line 104
const user = await apiCall(API_CONFIG.ENDPOINTS.GET_USER_BY_ID, {
  method: 'POST',
  body: JSON.stringify({userId: id})
})
// Expands to: POST /admin/user/getbyid
```

**Backend Endpoint**:
```
POST /admin/user/getbyid
Authorization: Bearer <token>
Content-Type: application/json
```

**Backend Input**:
```json
{
  "userId": 1
}
```

**Backend Output**:
```json
{
  "userId": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER" or "ADMIN",
  "createdAt": "2024-01-15",
  "updatedAt": "2024-01-20"
}
```

#### MODIFY User
**Frontend**:
```javascript
// UserManagement.jsx line 84
await apiCall(API_CONFIG.ENDPOINTS.MODIFY_USER, {
  method: 'PUT',
  body: JSON.stringify({userId, username, email, role})
})
// Expands to: PUT /admin/user/modify
```

**Backend Endpoint**:
```
PUT /admin/user/modify
Authorization: Bearer <token>
Content-Type: application/json
```

**Backend Input**:
```json
{
  "userId": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER" or "ADMIN"
}
```

**Backend Output**:
```json
{
  "userId": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER",
  "createdAt": "2024-01-15",
  "updatedAt": "2024-01-20"
}
```

---

### 4. BUSINESS REPORTS ENDPOINTS

#### GET Overall Business Stats
**Frontend**:
```javascript
// AdminDashboard.jsx line 161, BusinessReports.jsx line 34
const data = await apiCall(API_CONFIG.ENDPOINTS.BUSINESS_OVERALL);
// Expands to: GET /admin/business/overall
```

**Backend Endpoint**:
```
GET /admin/business/overall
Authorization: Bearer <token>
```

**Backend Output**:
```json
{
  "totalRevenue": 10000.00,
  "totalOrders": 50,
  "totalItemsSold": 150,
  "averageOrderValue": 200.00,
  "totalProducts": 25,
  "totalUsers": 100,
  "todayOrders": 5,
  "topProducts": [
    {
      "productName": "Product A",
      "quantitySold": 20,
      "revenue": 2000.00
    }
  ],
  "orderDetails": [
    {
      "orderId": 1,
      "customerName": "John Doe",
      "amount": 199.99,
      "date": "2024-01-20"
    }
  ]
}
```

#### GET Daily Business Report
**Frontend**:
```javascript
// BusinessReports.jsx line 36
const endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_DAILY}?date=${filters.date}`;
const data = await apiCall(endpoint);
// Expands to: GET /admin/business/daily?date=2024-01-20
```

**Backend Endpoint**:
```
GET /admin/business/daily?date=2024-01-20
Authorization: Bearer <token>
```

**Query Parameters**:
- `date`: YYYY-MM-DD format

**Backend Output**: Same structure as BUSINESS_OVERALL

#### GET Monthly Business Report
**Frontend**:
```javascript
// BusinessReports.jsx line 38
const endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_MONTHLY}?month=${filters.month}&year=${filters.year}`;
const data = await apiCall(endpoint);
// Expands to: GET /admin/business/monthly?month=1&year=2024
```

**Backend Endpoint**:
```
GET /admin/business/monthly?month=1&year=2024
Authorization: Bearer <token>
```

**Query Parameters**:
- `month`: 1-12
- `year`: YYYY

**Backend Output**: Same structure as BUSINESS_OVERALL

#### GET Yearly Business Report
**Frontend**:
```javascript
// BusinessReports.jsx line 40
const endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_YEARLY}?year=${filters.year}`;
const data = await apiCall(endpoint);
// Expands to: GET /admin/business/yearly?year=2024
```

**Backend Endpoint**:
```
GET /admin/business/yearly?year=2024
Authorization: Bearer <token>
```

**Query Parameters**:
- `year`: YYYY

**Backend Output**: Same structure as BUSINESS_OVERALL

---

## ✅ HTTP Status Codes Expected

| Status | Meaning | What Frontend Does |
|--------|---------|-------------------|
| 200 OK | Success | Use response data |
| 201 Created | Resource created | Refresh list, show success |
| 400 Bad Request | Invalid input | Show error message |
| 401 Unauthorized | Invalid/expired token | Show "Please login again" |
| 403 Forbidden | Not admin role | Show "Admin access required" |
| 404 Not Found | Endpoint doesn't exist | Show "Endpoint not found" |
| 500 Server Error | Backend error | Show generic error |

---

## 🔍 Frontend Code Flow Example

### Login Flow
```
1. UserLogin.jsx receives username/password
2. POST /api/auth/login with credentials
3. Backend validates and returns token + role + username
4. Frontend stores all three in localStorage
5. Frontend checks role:
   - "ADMIN" → navigate to /admin/dashboard
   - "USER" → navigate to /home
```

### Product List Flow
```
1. User navigates to /admin/dashboard/products
2. ProductManagement.jsx component mounts
3. useEffect calls fetchProducts()
4. fetchProducts() calls apiCall(GET_PRODUCTS)
5. apiCall adds token to Authorization header
6. Vite proxy forwards to http://localhost:9090/api/products
7. Backend validates token, checks if admin, returns products
8. Frontend stores in state
9. Component renders product table
```

### Add Product Flow
```
1. User fills form and clicks "Add Product"
2. handleAddProduct validates form data
3. apiCall(ADD_PRODUCT) with POST method
4. apiCall includes token in Authorization header
5. Vite proxy forwards to http://localhost:9090/admin/products/add
6. Backend validates token, checks admin role, creates product
7. Frontend calls fetchProducts() to refresh list
8. Success message shown
```

---

## 🚨 Error Handling

### Frontend expects these error response formats:

#### 401 Unauthorized (Invalid Token)
```json
{
  "error": "Invalid or expired token",
  "status": 401
}
```
Frontend action: Show "Authentication required. Please log in again."

#### 403 Forbidden (Not Admin)
```json
{
  "error": "Insufficient permissions",
  "status": 403
}
```
Frontend action: Show "Admin access required to perform this action"

#### 400 Bad Request (Invalid Input)
```json
{
  "error": "Invalid request data",
  "message": "Field name is required",
  "status": 400
}
```
Frontend action: Show error message

#### 500 Server Error
```json
{
  "error": "Internal server error",
  "status": 500
}
```
Frontend action: Show generic error message

---

## 📊 Summary Table

| Component | Endpoint | Method | Auth | Admin Role | Input | Output |
|-----------|----------|--------|------|-----------|-------|--------|
| LoginForm | /api/auth/login | POST | No | No | credentials | token, role, username |
| ProductMgmt | /api/products | GET | Yes | Yes | - | product[] |
| ProductMgmt | /admin/products/add | POST | Yes | Yes | product data | success |
| ProductMgmt | /admin/products/delete | DELETE | Yes | Yes | productId | success |
| UserMgmt | /api/users | GET | Yes | Yes | - | user[] |
| UserMgmt | /admin/user/getbyid | POST | Yes | Yes | userId | user |
| UserMgmt | /admin/user/modify | PUT | Yes | Yes | user data | user |
| Reports | /admin/business/overall | GET | Yes | Yes | - | stats |
| Reports | /admin/business/daily | GET | Yes | Yes | date | stats |
| Reports | /admin/business/monthly | GET | Yes | Yes | month, year | stats |
| Reports | /admin/business/yearly | GET | Yes | Yes | year | stats |

---

## ✅ Checklist for Backend Implementation

- [ ] Login endpoint returns token in response
- [ ] All endpoints accept Bearer token in Authorization header
- [ ] All endpoints validate token before processing
- [ ] Admin endpoints check for "ADMIN" role
- [ ] Endpoints return correct HTTP status codes
- [ ] Error responses are JSON with error field
- [ ] CORS configured for http://localhost:5174
- [ ] CORS allows credentials (for cookies)
- [ ] All response data matches expected format
- [ ] All endpoints are at paths specified above

---

**Last Update**: February 28, 2026  
**Verification**: Complete mapping of frontend to backend
