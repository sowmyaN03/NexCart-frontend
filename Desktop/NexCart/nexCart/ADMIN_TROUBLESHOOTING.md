# Admin Panel Troubleshooting Checklist

## ✅ Before Testing Admin Panel

### 1. **Backend Running?**
```bash
# In your backend terminal, make sure it's running
# It should show: "Server running on port 8080" or similar
```

### 2. **Frontend Running?**
```bash
# In your frontend (NexCart) terminal:
npm start
# Should show: "Local: http://localhost:3000"
```

### 3. **Correct Port Configuration**
- Open `src/config/apiConfig.js`
- Verify `BASE_URL` matches your backend port:
  ```javascript
  BASE_URL: 'http://localhost:8080',
  ```

## 🔍 Testing Steps

### Step 1: Access Admin Login
1. Go to `http://localhost:3000/admin/login`
2. You should see the admin login page
3. If not, check browser console (F12) for errors

### Step 2: Login
- **Username**: `admin`
- **Password**: `admin123`
- Click Login

### Step 3: Check Dashboard
After login, you should see:
- Sidebar with navigation menu
- Dashboard with 4 stat cards
- If data shows, backend is working ✅
- If data is 0, continue below

## 🐛 Debug - Check What's Going Wrong

### Frontend - Check Browser Console (F12)
1. Press `F12` to open DevTools
2. Go to **Console** tab
3. Look for error messages like:
   - `Error fetching stats:`
   - `API Error: 404`
   - `Cannot connect to http://localhost:8080`

### Frontend - Check Network Requests
1. Press `F12` to open DevTools
2. Go to **Network** tab
3. Refresh page (Ctrl+R)
4. Look for requests to:
   - `http://localhost:8080/admin/business/overall`
   - Check the Response to see what data is returned

**Expected Response Example:**
```json
{
  "totalRevenue": 1000.00,
  "totalOrders": 5,
  "totalItemsSold": 20,
  "averageOrderValue": 200.00,
  "totalProducts": 10,
  "totalUsers": 50
}
```

### Backend - Check Server Logs
1. Check your backend terminal for any error messages
2. Look for:
   - `CORS` errors → Need to enable CORS
   - `Database connection failed` → Database issue
   - `404 Not Found` → Endpoint doesn't exist

## 🔧 Common Problems & Solutions

### Problem: "No products available" on Products page
**Cause**: Products table is empty or endpoint not returning data

**Fix**:
1. Check if products exist in database
2. Verify `/api/products` endpoint exists in backend
3. Test endpoint manually:
   ```bash
   curl http://localhost:8080/api/products
   ```
4. Compare response with expected format in BACKEND_INTEGRATION_GUIDE.md

### Problem: "No users found" on Users page
**Cause**: Users table is empty or endpoint not returning data

**Fix**:
1. Check if users exist in database
2. Verify `/api/users` endpoint exists in backend
3. Test endpoint manually:
   ```bash
   curl http://localhost:8080/api/users
   ```

### Problem: "Dashboard shows all zeros"
**Cause**: `/admin/business/overall` endpoint not working

**Fix**:
1. Check if endpoint is properly implemented
2. Test manually:
   ```bash
   curl http://localhost:8080/admin/business/overall
   ```
3. Check backend logs for errors

### Problem: "Cannot POST /admin/products/add"
**Cause**: Endpoint not found or wrong method

**Fix**:
1. Verify controller has `@PostMapping("/add")`
2. Check URL path is correct: `/admin/products/add`
3. Verify CORS is enabled for POST requests

### Problem: CORS Error
**Error**: `No 'Access-Control-Allow-Origin' header`

**Solution** - Add CORS to your backend (Spring Boot example):
```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/admin/...")
public class AdminController {
  // Your code
}
```

Or globally in your backend:
```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                    .allowedOrigins("http://localhost:3000")
                    .allowedMethods("GET", "POST", "PUT", "DELETE")
                    .allowCredentials(true);
            }
        };
    }
}
```

## ✨ Success Checklist

When everything is working:

- ✅ Admin Login page loads
- ✅ Login with admin/admin123 works
- ✅ Dashboard shows stats (not all zeros)
- ✅ Products page lists products
- ✅ Users page lists users
- ✅ Can add new products
- ✅ Can edit user details
- ✅ Reports generate statistics
- ✅ No errors in browser console
- ✅ No errors in backend logs

## 📝 Quick Test Commands

Test your backend endpoints manually:

```bash
# Test if backend is running
curl http://localhost:8080/

# Get all products
curl http://localhost:8080/api/products

# Get all users
curl http://localhost:8080/api/users

# Get business statistics
curl http://localhost:8080/admin/business/overall

# Test adding product (POST)
curl -X POST http://localhost:8080/admin/products/add \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","price":99.99,"stock":10,"description":"Test"}'

# Test different date format for daily report
curl "http://localhost:8080/admin/business/daily?date=2024-01-20"

# Test monthly report
curl "http://localhost:8080/admin/business/monthly?month=1&year=2024"
```

## 📞 Need More Help?

1. **Check Logs**: Both frontend console (F12) and backend terminal
2. **Check Network Tab**: See actual API responses
3. **Read Endpoint Details**: See BACKEND_INTEGRATION_GUIDE.md
4. **Compare Implementation**: Check if backend matches API format
5. **Enable Debug Mode**: Add `console.log()` statements in components

---

## 🎯 What Should Admin Panel Show

### Dashboard Tab
- Total Products: Number from database
- Total Users: Number from database
- Total Revenue: Sum of all order amounts
- Today's Orders: Count of orders today

### Products Tab
- Table with all products from database
- Add Product button works
- Delete button works

### Users Tab
- Table with all users from database
- Edit button opens user details
- Save changes updates database

### Reports Tab
- Overall, Daily, Monthly, Yearly tabs
- Generate Report button shows statistics
- Tables show products sold and orders

If you see all this working, the admin panel is fully integrated! 🎉
