# Frontend-Backend Integration Testing Guide

## 🚀 Quick Start

### Step 1: Start the Frontend
```bash
cd c:\Users\User\Desktop\NexCart\nexCart
npm run dev
```
Frontend will start on `http://localhost:5174` or `http://localhost:5175`

### Step 2: Ensure Backend is Running
Backend must be running on `http://localhost:9090`

### Step 3: Open Browser
Navigate to: `http://localhost:5174/login` (or 5175)

---

## 🧪 Testing Scenarios

### Test 1: Login as Admin
**Steps**:
1. Go to login page
2. Enter admin credentials (username & password)
3. Click Sign In

**Expected Results**:
- ✅ No error message
- ✅ Console shows token stored
- ✅ Redirects to `/admin/dashboard`
- ✅ AdminDashboard page displays with welcome message

**What to Check in Console (F12)**:
```
login response data: {...token, role: "ADMIN", username: "..."}
storing userRole: ADMIN
storing username: ...
storing auth token (first 20 chars): eyJ0eXAiOiJK...
token stored and retrieved: true length: XXX
session verification successful
Redirecting to admin dashboard
```

---

### Test 2: Admin Dashboard Overview
**Steps**:
1. Login as admin (Test 1)
2. Wait for dashboard to load
3. Check Dashboard tab

**Expected Results**:
- ✅ Dashboard shows loading then stats appear
- ✅ Stats show: Total Products, Total Users, Total Revenue, Today's Orders
- ✅ No errors in console

**What to Check**:
- Network tab: `GET /admin/business/overall` should be 200 OK
- Console: Should show `[apiCall] Endpoint: /admin/business/overall`
- Data should match backend response structure

---

### Test 3: Products Management
**Steps**:
1. From admin dashboard, click "Products" tab
2. Wait for products list to load
3. Try adding a new product (click "Add New Product")
4. Try deleting a product (click delete icon)

**Expected Results for Products List**:
- ✅ Products list loads without errors
- ✅ Shows all products with name, price, stock
- ✅ "Add New Product" button opens form
- Network tab: `GET /api/products` should be 200 OK

**Expected Results for Add Product**:
- ✅ Form accepts: name, description, price, stock, category, image URL
- ✅ Clicking submit sends POST to `/admin/products/add`
- ✅ Success message appears
- ✅ New product appears in list

**Expected Results for Delete Product**:
- ✅ Confirmation dialog appears
- ✅ Sends DELETE to `/admin/products/delete` with productId
- ✅ Success message appears
- ✅ Product removed from list

**What to Check in Console**:
```
ProductManagement - token check: exists= true length= XXX
ProductManagement.fetchProducts - token: exists (XXX chars)
[apiCall] has Authorization header: YES
ProductManagement - fetched X products
```

---

### Test 4: Users Management
**Steps**:
1. From admin dashboard, click "Users" tab
2. Wait for users list to load
3. Click on a user row to see details
4. Try updating user info
5. Close user details

**Expected Results for Users List**:
- ✅ Users list loads without errors
- ✅ Shows all users with ID, username, email, role
- ✅ "All Users (X)" shows count
- Network tab: `GET /api/users` should be 200 OK

**Expected Results for User Details**:
- ✅ Clicking user shows edit form on right side
- ✅ Form pre-fills with current user data
- ✅ Can edit username, email, role
- ✅ Clicking save sends PUT to `/admin/user/modify`
- ✅ Success message appears
- ✅ List refreshes with updated data

**What to Check**:
- Network tab should show:
  - `GET /api/users` (fetch list)
  - `POST /admin/user/getbyid` (fetch single user) - optional if not used
  - `PUT /admin/user/modify` (save changes)

---

### Test 5: Business Reports
**Steps**:
1. From admin dashboard, click "Reports" tab
2. View each report type:
   - Overall
   - Daily (with date picker)
   - Monthly (with month/year selectors)
   - Yearly (with year selector)

**Expected Results for Overall Report**:
- ✅ Shows stats: Total Revenue, Total Orders, Items Sold, Average Order Value
- ✅ Shows Top Selling Products table
- ✅ Shows Order Details table (recent orders)
- Network tab: `GET /admin/business/overall` should be 200 OK

**Expected Results for Daily Report**:
- ✅ Date picker shows current date
- ✅ Clicking "Generate Report" sends `GET /admin/business/daily?date=YYYY-MM-DD`
- ✅ Shows same structure as overall but for selected date only

**Expected Results for Monthly Report**:
- ✅ Month/Year dropdowns available
- ✅ Clicking "Generate Report" sends `GET /admin/business/monthly?month=X&year=YYYY`
- ✅ Shows aggregated data for that month

**Expected Results for Yearly Report**:
- ✅ Year dropdown available
- ✅ Clicking "Generate Report" sends `GET /admin/business/yearly?year=YYYY`
- ✅ Shows aggregated data for entire year

---

### Test 6: Error Scenarios

#### Scenario 6a: Expired/Invalid Token
**Steps**:
1. Login successfully
2. Clear token: `localStorage.removeItem('token')`
3. Try clicking Products tab
4. Attempt to refresh page

**Expected Results**:
- ✅ API call fails with 401 error
- ✅ Error message shows: "Authentication required. Please log in again."
- ✅ User sees error but dashboard remains (no crash)

---

#### Scenario 6b: Missing ADMIN Role (Customer trying to access admin)
**Steps**:
1. Login as regular customer (non-admin user)
2. Manually navigate to `/admin/dashboard`

**Expected Results**:
- ✅ Get redirected to `/login`
- ✅ Console shows: "Not an admin or not logged in, redirecting to login"
- ✅ Cannot access admin panel

---

#### Scenario 6c: Proxy Not Working (Backend Down)
**Steps**:
1. Stop backend server
2. Try calling any admin endpoint
3. Check error handling

**Expected Results**:
- ✅ Shows error message in UI
- ✅ Console shows connection error
- ✅ No 403/401 (would be timeout or connection refused)

---

## 🔍 Debugging Common Issues

### Issue: Products show but with 403 error

**Checklist**:
- [ ] Backend is running on port 9090
- [ ] Token exists: `localStorage.getItem('token')`
- [ ] Token is not empty/null
- [ ] User has ADMIN role
- [ ] Backend endpoint is `/api/products` (not `/api/products/` with trailing slash)
- [ ] Backend returns 200 OK status
- [ ] CORS headers include correct origin

**Debug Steps**:
1. Open DevTools (F12)
2. Go to Network tab
3. Click Products tab in admin
4. Find the GET request to `/api/products`
5. Check:
   - Status code (should be 200)
   - Request headers (should have Authorization header)
   - Response body (should be JSON array)
6. If 403: Backend is rejecting request
   - Check token validity in backend
   - Check role validation in backend
   - Check CORS configuration

---

### Issue: Login doesn't redirect to admin dashboard

**Debug Steps**:
```javascript
// In browser console after login attempt
localStorage.getItem('userRole')  // Should be "ADMIN"
localStorage.getItem('token')      // Should have a long JWT string
localStorage.getItem('username')   // Should show username
```

**If empty**:
- Backend login endpoint not returning these fields
- Check backend response structure
- Verify login response includes: `role`, `token`, `username`

**If present**:
- Check browser console for errors
- Look for "Redirecting to admin dashboard" message
- If not present, role didn't match "ADMIN" exactly
- Check case sensitivity in backend response

---

### Issue: Proxy not forwarding requests

**Debug Steps**:
1. Open Network tab in DevTools
2. Make a request (e.g., click Products)
3. Look at the request URL:
   - Should be `/api/products` (not full URL)
   - Should NOT have `http://localhost:9090` prefix
4. Look for proxy indicator:
   - Request size should be small (headers only)
   - Should show as proxied request

**If proxy not working**:
- Check vite.config.js proxy rules
- Restart vite dev server
- Check that backend port 9090 is correct
- Verify no typos in proxy target URL

---

## 📊 Network Tab Checklist

When testing, verify these network requests:

### Login Request
- [ ] POST /api/auth/login
- [ ] Status: 200 OK
- [ ] Response includes: token, role, username

### Products Fetch
- [ ] GET /api/products
- [ ] Status: 200 OK
- [ ] Response: Array of product objects

### Add Product
- [ ] POST /admin/products/add
- [ ] Status: 200 or 201 (depends on backend)
- [ ] Response: Confirmation or created product

### Users Fetch
- [ ] GET /api/users
- [ ] Status: 200 OK
- [ ] Response: Array of user objects

### Business Reports
- [ ] GET /admin/business/overall
- [ ] GET /admin/business/daily?date=...
- [ ] GET /admin/business/monthly?month=...&year=...
- [ ] GET /admin/business/yearly?year=...
- [ ] All: Status 200 OK with correct data

---

## 🛠️ Tools & Commands

### Clear Browser Data
```javascript
// In browser console
localStorage.clear()
sessionStorage.clear()
location.reload()
```

### Check Specific Values
```javascript
// In browser console
localStorage.getItem('token')
localStorage.getItem('userRole')
localStorage.getItem('username')
JSON.parse(localStorage.getItem('theme'))
```

### Manual API Test
```javascript
// In browser console - test if token is working
const token = localStorage.getItem('token');
fetch('/api/products', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
}).then(r => r.json()).then(console.log)
```

### View API Debug Logs
```javascript
// All console messages with [apiCall] prefix show API details
// Filter console by: "[apiCall]"
```

---

## ✅ Successful Test Indicators

**Setup is correct if**:
1. ✅ Login works without errors
2. ✅ Token stored in localStorage
3. ✅ Redirects to admin dashboard
4. ✅ Products list loads
5. ✅ Users list loads
6. ✅ Reports load with data
7. ✅ Add/Edit/Delete operations work
8. ✅ No 403 or 401 errors (after login)
9. ✅ Console shows successful API calls
10. ✅ Network tab shows 200 status codes

---

## 🚨 Critical Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| 403 Forbidden | Missing token or invalid | Check localStorage token, re-login |
| 401 Unauthorized | Token expired | Clear token, login again |
| CORS Error | Backend CORS headers missing | Configure backend CORS for `http://localhost:5174` |
| Network Error | Backend not running | Start backend on port 9090 |
| 404 Not Found | Endpoint path mismatch | Verify endpoint URLs in apiConfig.js match backend |
| Redirect Loop | Role not recognized | Check backend returns exact "ADMIN" role |
| Blank Dashboard | Stats API failing | Check `/admin/business/overall` endpoint |

---

## 📞 Support

If you encounter issues:

1. **Check Console** (F12):
   - Look for [apiCall] messages
   - Check Authorization header presence
   - Check error messages

2. **Check Network** (F12 → Network tab):
   - Verify request method (GET, POST, etc.)
   - Check status code
   - Review response body

3. **Check Backend**:
   - Verify running on port 9090
   - Check logs for errors
   - Verify tokens are properly validated
   - Check CORS configuration

---

**Last Updated**: February 28, 2026  
**Test Coverage**: All admin features
