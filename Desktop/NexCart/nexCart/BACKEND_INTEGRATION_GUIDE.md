# Admin Panel Backend Integration Guide

## Configuration

The admin panel is now configured to work with your backend. All API endpoints are centralized in `src/config/apiConfig.js`.

### Quick Setup

1. **Update API Base URL** (if your backend is on a different port):
   
   Open `src/config/apiConfig.js` and modify:
   ```javascript
   BASE_URL: 'http://localhost:9090',  // the URL where your backend is running
   ```
   All requests include credentials (`withCredentials`/`credentials: 'include'`) so make sure CORS on the backend allows the frontend origin.

2. **Run the frontend on port 5174** to match the CORS configuration in the backend:
   ```bash
   npm run dev -- --port 5174
   ```
   (the shipped `vite.config.js` already sets `server.port` to 5174.)

2. **Start your Node development server**:
   ```bash
   npm start
   ```

3. **Access Login Page**:
   ```
   http://localhost:3000/login  (or /admin/login – both redirect here)
   ```
   The same form is used for normal customers and administrators. Use the credentials defined in your backend database; the response includes a `role` field (`USER` or `ADMIN`) which determines whether the front end navigates to the customer home or to the admin dashboard.


## Backend Endpoints Required

Make sure your backend has the following endpoints:

### 1. **Products API**
```
GET  /api/products           - List all products
POST /admin/products/add     - Add new product
DELETE /admin/products/delete - Delete product
```

Request/Response format:
```javascript
// GET /api/products - Response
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

// POST /admin/products/add - Request
{
  "name": "Product Name",
  "description": "Description",
  "price": 99.99,
  "stock": 10,
  "categoryId": 1,
  "imageUrl": "http://..."
}

// DELETE /admin/products/delete - Request
{
  "productId": 1
}
```

### 2. **Users API**
```
GET  /api/users              - List all users
GET  /admin/user/getbyid     - Get user by ID
PUT  /admin/user/modify      - Update user
```

Request/Response format:
```javascript
// GET /api/users - Response
[
  {
    "userId": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "USER",
    "createdAt": "2024-01-15",
    "updatedAt": "2024-01-20"
  }
]

// GET /admin/user/getbyid - Request
{
  "userId": 1
}

// PUT /admin/user/modify - Request
{
  "userId": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER"
}

// PUT /admin/user/modify - Response
{
  "userId": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER",
  "createdAt": "2024-01-15",
  "updatedAt": "2024-01-20"
}
```

### 3. **Business Reports API**
```
GET /admin/business/overall   - Overall statistics
GET /admin/business/daily     - Daily report (query: date=YYYY-MM-DD)
GET /admin/business/monthly   - Monthly report (query: month=1-12, year=YYYY)
GET /admin/business/yearly    - Yearly report (query: year=YYYY)
```

Request/Response format:
```javascript
// GET /admin/business/overall - Response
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

// GET /admin/business/daily?date=2024-01-20 - Response
{
  "totalRevenue": 500.00,
  "totalOrders": 5,
  "totalItemsSold": 15,
  "averageOrderValue": 100.00,
  "topProducts": [...],
  "orderDetails": [...]
}

// GET /admin/business/monthly?month=1&year=2024 - Response
{
  "totalRevenue": 8000.00,
  "totalOrders": 40,
  "totalItemsSold": 120,
  "averageOrderValue": 200.00,
  "topProducts": [...],
  "orderDetails": [...]
}

// GET /admin/business/yearly?year=2024 - Response
{
  "totalRevenue": 100000.00,
  "totalOrders": 500,
  "totalItemsSold": 1500,
  "averageOrderValue": 200.00,
  "topProducts": [...],
  "orderDetails": [...]
}
```

## Common Issues & Solutions

### Admin page is empty
**Solution**: 
1. Ensure backend is running on `http://localhost:8080`
2. Check browser console for errors (F12)
3. Check backend logs for API errors
4. Verify CORS is enabled in your backend

### Getting 404 errors
**Solution**:
1. Verify endpoint URLs are correct in `apiConfig.js`
2. Check that your backend controllers are properly mapped
3. Ensure the endpoints exactly match your backend routes

### Getting 500 errors
**Solution**:
1. Check backend logs for detailed error messages
2. Verify database connection in backend
3. Check request payload matches backend expectations

### Data not showing up
**Solution**:
1. Make sure products and users exist in your database
2. Check the API response format matches expected structure
3. Open browser DevTools → Network tab to see actual API responses
4. Compare actual response with expected format above

## Development Debugging

### Check API Responses
1. Open browser DevTools (F12)
2. Go to Network tab
3. Make a request (e.g., add product, view dashboard)
4. Click on the API call
5. Check the Response tab to see what data is returned

### Enable Console Logging
The components will log errors to console. Check:
- F12 → Console tab
- Look for error messages with endpoint URLs
- Verify the actual response data

## Testing Without Backend

If you don't have the backend ready yet, mock the API responses:

1. In `src/config/apiConfig.js`, modify the `apiCall` function to return mock data:

```javascript
export const apiCall = async (endpoint, options = {}) => {
  // Mock response for testing
  if (endpoint === API_CONFIG.ENDPOINTS.GET_PRODUCTS) {
    return [
      {
        productId: 1,
        name: "Test Product",
        price: 99.99,
        stock: 10,
        description: "Test Description",
        categoryId: 1,
        imageUrl: "http://example.com/image.jpg"
      }
    ];
  }
  
  // ... add more mock data for other endpoints
};
```

## Next Steps

1. ✅ Update `API_BASE_URL` in `apiConfig.js` if needed
2. ✅ Verify all backend endpoints are available
3. ✅ Test each admin feature:
   - Dashboard (should show stats)
   - Products (should list products)
   - Users (should list users)
   - Reports (should generate reports)
4. ✅ Check browser console for any errors
5. ✅ Monitor backend logs while testing

---

For more details on each component, see [ADMIN_PANEL_README.md](./ADMIN_PANEL_README.md)
