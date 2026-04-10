# Backend Endpoint Checker

Use this guide to identify which endpoints your backend has and verify the admin panel will work with them.

## 🔍 How to Check Your Backend Endpoints

### Option 1: Using curl (Command Line)
```bash
# List all endpoints (Spring Boot)
curl http://localhost:8080/actuator/mappings 2>/dev/null | grep -i "admin\|product\|user\|business"
```

### Option 2: Check Your Backend Code
Look for these patterns in your controllers:

```java
@RestController
@RequestMapping("/admin/...")
@GetMapping
@PostMapping
@PutMapping
@DeleteMapping
```

### Option 3: Browser Network Tab
1. Start frontend: `npm start`
2. Open DevTools (F12)
3. Go to **Network** tab
4. Navigate admin panel
5. Watch API calls - each request shows the endpoint

## 📋 Required Endpoints Checklist

### Products Management
- [ ] `GET /api/products` - List products
  ```bash
  curl http://localhost:8080/api/products
  ```

- [ ] `POST /admin/products/add` - Add product
  ```bash
  curl -X POST http://localhost:8080/admin/products/add \
    -H "Content-Type: application/json" \
    -d '{"name":"Test","price":99.99,"stock":10}'
  ```

- [ ] `DELETE /admin/products/delete` - Delete product
  ```bash
  curl -X DELETE http://localhost:8080/admin/products/delete \
    -H "Content-Type: application/json" \
    -d '{"productId":1}'
  ```

### Users Management
- [ ] `GET /api/users` - List users
  ```bash
  curl http://localhost:8080/api/users
  ```

- [ ] `GET /admin/user/getbyid` - Get user details
  ```bash
  curl http://localhost:8080/admin/user/getbyid \
    -H "Content-Type: application/json" \
    -d '{"userId":1}'
  ```

- [ ] `PUT /admin/user/modify` - Update user
  ```bash
  curl -X PUT http://localhost:8080/admin/user/modify \
    -H "Content-Type: application/json" \
    -d '{"userId":1,"username":"john","email":"john@example.com","role":"USER"}'
  ```

### Business Reports
- [ ] `GET /admin/business/overall` - Overall stats
  ```bash
  curl http://localhost:8080/admin/business/overall
  ```

- [ ] `GET /admin/business/daily` - Daily report
  ```bash
  curl "http://localhost:8080/admin/business/daily?date=2024-01-20"
  ```

- [ ] `GET /admin/business/monthly` - Monthly report
  ```bash
  curl "http://localhost:8080/admin/business/monthly?month=1&year=2024"
  ```

- [ ] `GET /admin/business/yearly` - Yearly report
  ```bash
  curl "http://localhost:8080/admin/business/yearly?year=2024"
  ```

## 🔄 Expected Response Formats

When endpoints work, they should return data like this:

### Products Response
```json
[
  {
    "productId": 1,
    "name": "Product Name",
    "description": "Description",
    "price": 99.99,
    "stock": 10,
    "categoryId": 1,
    "imageUrl": "url"
  }
]
```

### Users Response
```json
[
  {
    "userId": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "USER",
    "createdAt": "2024-01-15",
    "updatedAt": "2024-01-15"
  }
]
```

### Business Overall Response
```json
{
  "totalRevenue": 10000.00,
  "totalOrders": 50,
  "totalItemsSold": 150,
  "averageOrderValue": 200.00,
  "totalProducts": 25,
  "totalUsers": 100,
  "todayOrders": 5
}
```

## ⚙️ If Endpoints Don't Match

If your backend has different endpoint names, update them in:

**File**: `src/config/apiConfig.js`

```javascript
ENDPOINTS: {
  GET_PRODUCTS: '/your/custom/endpoint/path',
  ADD_PRODUCT: '/your/custom/endpoint/path',
  // ... update all endpoints here
}
```

## 🚨 Common Backend Issues

### Backend on Different Port?
```javascript
// In src/config/apiConfig.js
BASE_URL: 'http://localhost:9090',  // Change to your port
```

### Different Base Path?
If your API has a base path like `/api/v1`:
```javascript
BASE_URL: 'http://localhost:8080/api/v1',
```

### CORS Not Enabled?
Add to your backend controller:
```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/admin/products")
public class AdminProductController { ... }
```

## 📊 Verification Flow

1. **Check Backend Running**
   ```bash
   curl http://localhost:8080/
   # Should respond (any response means server is up)
   ```

2. **Check Each Endpoint**
   - Copy each curl command above
   - Run in terminal
   - If no response after 30 seconds → endpoint doesn't exist
   - If error response → endpoint exists but has error

3. **Check Response Format**
   - Save the JSON response
   - Compare with format above
   - If fields are different → adjust frontend

4. **Update Frontend Config**
   - Update `apiConfig.js` if endpoints differ
   - Restart frontend: `npm start`
   - Test admin panel again

## 💾 Database Requirements

Make sure your database has:

- [ ] **Products Table** - with fields: productId, name, price, stock, description, categoryId, imageUrl
- [ ] **Users Table** - with fields: userId, username, email, role, createdAt, updatedAt
- [ ] **Orders Table** - with fields: orderId, userId, amount, createdAt
- [ ] **Order Items Table** - with fields: orderId, productId, quantity, price

## 🎯 Testing Workflow

```
1. Start Backend
   └─ Check it responds to requests
   
2. Check Endpoints Exist
   └─ Run curl commands from above
   
3. Verify Response Format
   └─ Compare with expected formats
   
4. Update Frontend Config (if needed)
   └─ Edit apiConfig.js
   
5. Restart Frontend
   └─ npm start
   
6. Test Admin Panel
   └─ Login and verify all tabs work
```

## 📞 Debugging Help

If something doesn't work:

1. **Terminal 1 (Backend)**
   - Watch logs while making requests
   - Note any errors

2. **Terminal 2 (Frontend)**
   - Watch for build errors

3. **Browser (Frontend)**
   - Press F12
   - Go to Network tab
   - Make request
   - See actual response vs expected

4. **Compare & Fix**
   - Update backend or frontend as needed

---

**Once all checkmarks (☑️) are checked above, your admin panel will work perfectly!**
