# Frontend Admin API Endpoints - Detailed Verification

## ✅ Authentication Endpoints

### POST /api/auth/login
**Frontend Implementation**: UserLogin.jsx (using axios)
**Expected Backend Response**:
```json
{
  "token": "jwt_token_string",
  "role": "ADMIN" or "USER",
  "username": "username",
  "message": "Login successful"
}
```
**Frontend Action**:
- Stores token in localStorage['token']
- Stores role in localStorage['userRole']
- Stores username in localStorage['username']
- Redirects based on role

---

## ✅ Product Management Endpoints

### GET /api/products
**Method**: GET
**Component**: ProductManagement.jsx (line 27)
**Authentication**: Required (Bearer token)
**Frontend Call**:
```javascript
const data = await apiCall(API_CONFIG.ENDPOINTS.GET_PRODUCTS);
```
**Expected Response**:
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
**Error Handling**: 
- 401: Authentication required
- 403: Admin access required
- Other: Generic error message

---

### POST /admin/products/add
**Method**: POST
**Component**: ProductManagement.jsx (line 85)
**Authentication**: Required (Bearer token + Admin role)
**Frontend Call**:
```javascript
await apiCall(API_CONFIG.ENDPOINTS.ADD_PRODUCT, {
  method: 'POST',
  body: JSON.stringify({
    name: string,
    description: string,
    price: number,
    stock: number,
    categoryId: number,
    imageUrl: string
  })
});
```
**Expected Response**: Product created successfully or error

---

### DELETE /admin/products/delete
**Method**: DELETE
**Component**: ProductManagement.jsx (line 118)
**Authentication**: Required (Bearer token + Admin role)
**Frontend Call**:
```javascript
await apiCall(API_CONFIG.ENDPOINTS.DELETE_PRODUCT, {
  method: 'DELETE',
  body: JSON.stringify({ productId: number })
});
```
**Expected Response**: Product deleted successfully or error

---

## ✅ User Management Endpoints

### GET /api/users
**Method**: GET
**Component**: UserManagement.jsx (line 25)
**Authentication**: Required (Bearer token)
**Frontend Call**:
```javascript
const data = await apiCall(API_CONFIG.ENDPOINTS.GET_USERS);
```
**Expected Response**:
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
**Error Handling**: Same as GET /api/products

---

### POST /admin/user/getbyid
**Method**: POST
**Component**: UserManagement.jsx (line 105)
**Authentication**: Required (Bearer token + Admin role)
**Frontend Call**:
```javascript
const user = await apiCall(API_CONFIG.ENDPOINTS.GET_USER_BY_ID, {
  method: 'POST',
  body: JSON.stringify({ userId: number })
});
```
**Expected Response**:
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

---

### PUT /admin/user/modify
**Method**: PUT ✅ (Correctly configured)
**Component**: UserManagement.jsx (line 95)
**Authentication**: Required (Bearer token + Admin role)
**Frontend Call**:
```javascript
await apiCall(API_CONFIG.ENDPOINTS.MODIFY_USER, {
  method: 'PUT',
  body: JSON.stringify({
    userId: number,
    username: string,
    email: string,
    role: "USER" or "ADMIN"
  })
});
```
**Expected Response**:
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

## ✅ Business Reports Endpoints

### GET /admin/business/overall
**Method**: GET
**Component**: AdminDashboard.jsx (line 167)
**Authentication**: Required (Bearer token + Admin role)
**Frontend Call**:
```javascript
const data = await apiCall(API_CONFIG.ENDPOINTS.BUSINESS_OVERALL);
```
**Expected Response**:
```json
{
  "totalRevenue": 10000.00,
  "totalOrders": 50,
  "totalItemsSold": 150,
  "averageOrderValue": 200.00,
  "totalProducts": 25,
  "totalUsers": 100,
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

---

### GET /admin/business/daily
**Method**: GET
**Component**: BusinessReports.jsx (line 35)
**Authentication**: Required (Bearer token + Admin role)
**Frontend Call**:
```javascript
const endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_DAILY}?date=2024-01-20`;
const data = await apiCall(endpoint);
```
**Query Parameters**:
- `date`: YYYY-MM-DD format
**Expected Response**: Same structure as BUSINESS_OVERALL

---

### GET /admin/business/monthly
**Method**: GET
**Component**: BusinessReports.jsx (line 37)
**Authentication**: Required (Bearer token + Admin role)
**Frontend Call**:
```javascript
const endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_MONTHLY}?month=1&year=2024`;
const data = await apiCall(endpoint);
```
**Query Parameters**:
- `month`: 1-12
- `year`: YYYY format
**Expected Response**: Same structure as BUSINESS_OVERALL

---

### GET /admin/business/yearly
**Method**: GET
**Component**: BusinessReports.jsx (line 39)
**Authentication**: Required (Bearer token + Admin role)
**Frontend Call**:
```javascript
const endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_YEARLY}?year=2024`;
const data = await apiCall(endpoint);
```
**Query Parameters**:
- `year`: YYYY format
**Expected Response**: Same structure as BUSINESS_OVERALL

---

## ✅ Other Endpoints (User Features)

### GET /api/orders
**Method**: GET
**Used By**: CartPage/OrdersPage components
**Authentication**: Required (Bearer token)
**Expected Response**:
```json
[
  {
    "orderId": 1,
    "userId": 1,
    "totalPrice": 199.99,
    "status": "pending" or "completed",
    "createdAt": "2024-01-20",
    "items": [
      {
        "itemId": 1,
        "productId": 1,
        "quantity": 2,
        "price": 99.99
      }
    ]
  }
]
```

---

### POST /api/payment/create
**Method**: POST
**Used By**: Payment processing components
**Authentication**: Required (Bearer token)
**Frontend Call**:
```javascript
const response = await apiCall(API_CONFIG.ENDPOINTS.PAYMENT_CREATE, {
  method: 'POST',
  body: JSON.stringify({
    orderId: number,
    amount: number,
    // ... other payment details
  })
});
```

---

### POST /api/payment/verify
**Method**: POST
**Used By**: Payment verification
**Authentication**: Required (Bearer token)
**Frontend Call**:
```javascript
const response = await apiCall(API_CONFIG.ENDPOINTS.PAYMENT_VERIFY, {
  method: 'POST',
  body: JSON.stringify({
    paymentId: string,
    // ... verification data
  })
});
```

---

## 🔐 Authentication & Authorization

### Request Headers (All Requests)
```javascript
{
  'Content-Type': 'application/json',
  'Authorization': 'Bearer <token_from_localStorage>',
  // credentials: 'include' (handled automatically by apiCall function)
}
```

### Token Storage
**Location**: `localStorage['token']`
**Inserted By**: UserLogin.jsx (line 70)
**Extracted From**: Login response under `token`, `accessToken`, or `jwt` field

### Role Storage
**Location**: `localStorage['userRole']`
**Usage**: AdminDashboard.jsx performs role check (line 28)
**Validation**: Must be exactly "ADMIN" (not case-sensitive after normalization)

---

## 📋 Summary Checklist for Backend Implementation

### Must have endpoints (currently configured):
- ✅ POST /api/auth/login - Returns token, role, username
- ✅ GET /api/products - Returns product array
- ✅ POST /admin/products/add - Creates product
- ✅ DELETE /admin/products/delete - Deletes product
- ✅ GET /api/users - Returns users array
- ✅ POST /admin/user/getbyid - Returns single user
- ✅ PUT /admin/user/modify - Updates user
- ✅ GET /admin/business/overall - Returns stats
- ✅ GET /admin/business/daily - Returns daily stats with date filter
- ✅ GET /admin/business/monthly - Returns monthly stats with month/year filter
- ✅ GET /admin/business/yearly - Returns yearly stats with year filter

### Nice to have endpoints (optional):
- GET /api/orders - For customer order page
- POST /api/payment/create - For payment processing
- POST /api/payment/verify - For payment verification

---

## 🐛 Debugging Tips

### Check Token in Browser
```javascript
// In browser console
localStorage.getItem('token')
localStorage.getItem('userRole')
localStorage.getItem('username')
```

### Check API Response
```javascript
// In browser console
fetch('/api/products', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
}).then(r => r.json()).then(console.log)
```

### Check Network Traffic
1. Open DevTools (F12)
2. Go to Network tab
3. Make a request (e.g., click Products tab)
4. Click on the request
5. View:
   - Request Headers: Check Authorization header
   - Response: Check data structure
   - Status: Should be 200 if successful

---

## 🚀 Backend Must-Do's

1. ✅ Ensure all endpoints match the paths in apiConfig.js exactly
2. ✅ Return correct HTTP status codes (200, 401, 403, etc.)
3. ✅ Include token in response from login endpoint
4. ✅ Validate Bearer token in Authorization header
5. ✅ Check user role before allowing `/admin/*` endpoints
6. ✅ Return data in format expected by frontend (matching response structure)
7. ✅ Support CORS with credentials for http://localhost:5174
8. ✅ Handle and return meaningful error messages

---

**Last Updated**: February 28, 2026  
**Verification Status**: ✅ All endpoints configured
