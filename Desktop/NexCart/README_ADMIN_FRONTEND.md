# 🎯 Frontend Admin Setup - Quick Reference

## Current Status
✅ **Frontend is fully configured for admin functionalities**

---

## 🚀 Quick Start (3 Steps)

### 1️⃣ Start Frontend Development Server
```bash
cd c:\Users\User\Desktop\NexCart\nexCart
npm run dev
```
Frontend will be available at: `http://localhost:5174` or `http://localhost:5175`

### 2️⃣ Ensure Backend is Running
Backend must be running on: `http://localhost:9090`

### 3️⃣ Test the Connection
- Open `http://localhost:5174/login`
- Enter admin credentials
- Should redirect to admin dashboard automatically

---

## 📋 What's Configured

### ✅ API Endpoints (All in src/config/apiConfig.js)
```
Authentication:
  POST /api/auth/login          ← Returns {token, role, username}

Products (Admin):
  GET  /api/products            ← View products
  POST /admin/products/add      ← Add product
  DELETE /admin/products/delete ← Delete product

Users (Admin):
  GET  /api/users              ← View users
  POST /admin/user/getbyid     ← Get user details
  PUT  /admin/user/modify      ← Update user

Reports (Admin):
  GET /admin/business/overall              ← Overall stats
  GET /admin/business/daily?date=...       ← Daily report
  GET /admin/business/monthly?month=&year= ← Monthly report
  GET /admin/business/yearly?year=...      ← Yearly report
```

### ✅ Admin Components
- **AdminDashboard.jsx** - Main admin interface with 4 tabs
- **ProductManagement.jsx** - Manage products
- **UserManagement.jsx** - Manage users
- **BusinessReports.jsx** - View business reports
- **UserLogin.jsx** - Unified login for admins and customers

### ✅ Vite Proxy (vite.config.js)
All `/api` and `/admin` requests automatically proxied to `http://localhost:9090`

### ✅ Error Handling
- 401 → Re-login required
- 403 → Insufficient permissions
- Network errors → User-friendly messages
- Console debugging → Detailed logs in dev mode

---

## 🔐 Authentication Flow

```
1. User enters credentials → Login form
2. POST /api/auth/login → Backend validates
3. Backend returns: {token, role, username}
4. Frontend stores in localStorage
5. If role="ADMIN" → Redirect to /admin/dashboard
6. If role="USER" → Redirect to /home
7. All future requests auto-include token in Authorization header
8. Backend validates token on each request
```

---

## 📊 Admin Dashboard Breakdown

### Dashboard Tab
- Shows overall statistics
- Calls: `GET /admin/business/overall`

### Products Tab
- List all products
- Add new product
- Delete product
- Calls: GET, POST, DELETE to `/api/products` and `/admin/products/*`

### Users Tab
- List all users
- Edit user details
- Calls: GET `/api/users`, PUT `/admin/user/modify`

### Reports Tab
- Overall report
- Daily report (with date picker)
- Monthly report (with month/year dropdowns)
- Yearly report (with year dropdown)
- Calls: GET `/admin/business/*` endpoints

---

## 🧪 Testing Checklist

- [ ] Frontend runs: `npm run dev`
- [ ] Can access: `http://localhost:5174/login`
- [ ] Can login with admin credentials
- [ ] Redirects to `/admin/dashboard`
- [ ] Dashboard loads statistics
- [ ] Products tab loads products list
- [ ] Users tab loads users list
- [ ] Reports tab loads report data
- [ ] Add/Edit/Delete operations work
- [ ] Network shows 200 OK (not 403/401)

---

## 🐛 If Something Goes Wrong

### Browser Console Debugging
```javascript
// Open DevTools → Console tab
// Check these values:
localStorage.getItem('token')      // Should have a JWT token
localStorage.getItem('userRole')   // Should be "ADMIN"
localStorage.getItem('username')   // Should have username
```

### Network Tab Debugging
1. Open DevTools → Network tab
2. Perform an action (e.g., click Products tab)
3. Look for the API request
4. Check:
   - Status: Should be 200 (not 403 or 401)
   - Request Headers: Should have `Authorization: Bearer <token>`
   - Response: Should have valid data

### Common Issues

| Issue | Check |
|-------|-------|
| 403 Forbidden | Token exists? Role is ADMIN? Backend validates correctly? |
| 401 Unauthorized | Token expired? Backend accepts token format? |
| Proxy not working | Backend running on 9090? Vite dev server restarted? |
| Page blank | Check browser console for errors |
| Login fails | Admin user exists in backend? Credentials correct? |

---

## 📁 Important Files

### Configuration
- `vite.config.js` - Proxy settings
- `src/config/apiConfig.js` - API endpoints and helpers
- `package.json` - Dependencies

### Components
- `src/components/UserLogin.jsx`
- `src/components/AdminDashboard.jsx`
- `src/components/ProductManagement.jsx`
- `src/components/UserManagement.jsx`
- `src/components/BusinessReports.jsx`

### Styles
- `src/components/AdminDashboard.css`
- `src/components/ProductManagement.css`
- `src/components/UserManagement.css`
- `src/components/BusinessReports.css`

---

## 📖 Full Documentation

For detailed information, see:
1. **INTEGRATION_READY.md** - Complete setup summary
2. **FRONTEND_INTEGRATION_CHECKLIST.md** - Full configuration checklist
3. **FRONTEND_ENDPOINT_VERIFICATION.md** - Detailed endpoint specs
4. **TESTING_GUIDE.md** - Complete testing procedures

---

## ⚡ Key Points to Remember

✅ Frontend token is stored in localStorage with key: `token`
✅ All API calls automatically include Authorization header
✅ CORS credentials are automatically included
✅ Both customer and admin login use same form
✅ Role is checked on frontend and backend
✅ Vite proxy handles all `/api` and `/admin` requests
✅ Backend port must be 9090 (or update in apiConfig.js)
✅ Frontend port is 5174-5175 (configurable in vite.config.js)

---

## 🎯 What To Do Next

### If Backend is Ready:
1. Start the dev server
2. Test login with admin credentials
3. Verify all pages load
4. Check Network tab for 200 status codes
5. Test CRUD operations

### If Backend is NOT Ready:
1. Refer to FRONTEND_ENDPOINT_VERIFICATION.md for required endpoints
2. Ensure all endpoints match the specified paths
3. Return data in correct JSON format
4. Validate tokens properly
5. Implement role-based access control

---

## 💡 Pro Tips

### Access Node Modules Without Restart
```javascript
// Window.open DevTools and run:
localStorage.removeItem('token')
location.reload()
// This clears token and refreshes without restart
```

### See All API Debug Logs
```javascript
// Filter console by: "[apiCall]"
// Shows all API requests with headers and responses
```

### Test API Manually
```javascript
// In DevTools console:
const token = localStorage.getItem('token');
fetch('/api/products', {
  headers: {'Authorization': `Bearer ${token}`}
}).then(r => r.json()).then(console.log)
```

---

## 🚀 You're Ready!

The frontend is **completely configured**. Your backend needs to:
1. Implement the endpoints from FRONTEND_ENDPOINT_VERIFICATION.md
2. Validate tokens and roles properly
3. Return data in expected format
4. Allow CORS for the frontend origin

Once backend is ready → Everything works automatically! ✨

---

**Last Update**: February 28, 2026
**Status**: ✅ Ready for Testing
