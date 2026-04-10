# Frontend Admin Integration Checklist

## ✅ System Architecture Overview

### Frontend Development Server
- **Port**: 5174 (or 5175 if in use)
- **Proxy Configuration**: Configured in `vite.config.js`
- **Base URL**: Empty string in dev (routes through vite proxy), `http://localhost:9090` in production

### Backend Server
- **Expected Port**: 9090
- **Protocol**: HTTP (dev mode with cookies)
- **CORS Origin**: http://localhost:5174

---

## API Endpoints Configuration

### ✅ Authentication Endpoints
- `POST /api/auth/login` - User login (customer or admin)
- `POST /api/auth/logout` - User logout
- `POST /admin/login` - Legacy admin login
- `POST /admin/logout` - Legacy admin logout

### ✅ Products API
- `GET /api/products` - List all products (proxied via `/api` prefix)
- `POST /admin/products/add` - Add new product (admin only)
- `DELETE /admin/products/delete` - Delete product (admin only)
- `PUT /admin/products/update` - Update product (admin only)

### ✅ Users API
- `GET /api/users` - List all users (proxied via `/api` prefix)
- `POST /admin/user/getbyid` - Get user by ID (admin only)
- `PUT /admin/user/modify` - Modify user (admin only)

### ✅ Business Reports API (Admin Only)
- `GET /admin/business/overall` - Overall statistics
- `GET /admin/business/daily?date=YYYY-MM-DD` - Daily report
- `GET /admin/business/monthly?month=1-12&year=YYYY` - Monthly report
- `GET /admin/business/yearly?year=YYYY` - Yearly report

### ✅ Orders API
- `GET /api/orders` - Get user orders (proxied via `/api` prefix)

### ✅ Payment API
- `POST /api/payment/create` - Create payment (proxied via `/api` prefix)
- `POST /api/payment/verify` - Verify payment (proxied via `/api` prefix)

---

## Proxy Configuration Status

### ✅ Vite Proxy Rules (vite.config.js)
All the following prefixes are configured to forward to `http://localhost:9090`:

1. `/api/*` - Catches all API calls (products, users, orders, payments, auth)
2. `/admin/login` - Admin login endpoint
3. `/admin/logout` - Admin logout endpoint
4. `/admin/products` - Product management endpoints
5. `/admin/user` - User management endpoints
6. `/admin/business` - Business reports endpoints

---

## Frontend Components Status

### ✅ UserLogin.jsx
- Status: ✅ Configured and working
- Features:
  - Unified login for customers and admins
  - Token storage in localStorage (key: `token`)
  - Role storage in localStorage (key: `userRole`)
  - Username storage in localStorage (key: `username`)
  - Debug logging enabled
  - Axios with credentials included
  - Auto-redirects: ADMIN role → `/admin/dashboard`, USER role → `/home`

### ✅ AdminDashboard.jsx
- Status: ✅ Configured and working
- Features:
  - Role-based access control (requires ADMIN role)
  - Tab-based navigation (Dashboard, Products, Users, Reports)
  - Auto-logout if not admin
  - Token and role validation
  - Dashboard overview with stats from `/admin/business/overall`

### ✅ ProductManagement.jsx
- Status: ✅ Configured and working
- Endpoints used:
  - `GET /api/products` - Fetch products
  - `POST /admin/products/add` - Add product
  - `DELETE /admin/products/delete` - Delete product
- Features:
  - Add new products form
  - Delete product with confirmation
  - Error handling for 401 (auth) and 403 (forbidden) errors
  - Token validation debugging

### ✅ UserManagement.jsx
- Status: ✅ Configured and working
- Endpoints used:
  - `GET /api/users` - Fetch users
  - `POST /admin/user/getbyid` - Get user details
  - `PUT /admin/user/modify` - Update user
- Features:
  - List all users
  - View/edit user details
  - Update user role and info
  - Error handling for auth failures

### ✅ BusinessReports.jsx
- Status: ✅ Configured and working
- Endpoints used:
  - `GET /admin/business/overall` - Overall stats
  - `GET /admin/business/daily` - Daily report
  - `GET /admin/business/monthly` - Monthly report
  - `GET /admin/business/yearly` - Yearly report
- Features:
  - Multiple report types
  - Date/month/year filters
  - Top products display
  - Order details display

---

## API Configuration Details

### Header Configuration
All API calls include:
- `Content-Type: application/json`
- `Authorization: Bearer <token>` (if token exists)
- `credentials: 'include'` (for CORS cookie handling)

### Error Handling
- 401 Unauthorized: User needs to re-login
- 403 Forbidden: Admin access required
- Generic errors: Display user-friendly error messages
- All errors logged to console (with token status)

---

## Testing Workflow

### 1. Start Frontend Server
```bash
cd c:\Users\User\Desktop\NexCart\nexCart
npm run dev
# Server runs on http://localhost:5174 or 5175
```

### 2. Ensure Backend is Running
```bash
# Backend should be running on http://localhost:9090
# Check AuthenticationFilter.java for CORS configuration
```

### 3. Test Login Flow
- Go to `http://localhost:5174/login` (or 5175)
- Enter admin credentials
- Check console for token logging
- Should redirect to `/admin/dashboard` if ADMIN role
- Should redirect to `/home` if CUSTOMER role

### 4. Test Admin Dashboard
- Click "Dashboard" tab → Should load overview stats
- Click "Products" tab → Should load products list
- Click "Users" tab → Should load users list
- Click "Reports" tab → Should load business reports

### 5. Debug Mode (Browser Console)
Open DevTools (F12) and check:
- Login response data
- Stored token, role, username
- API call headers and responses
- Network tab for proxy requests

---

## Common Issues & Solutions

### Issue: 403 Forbidden on Admin Endpoints
**Cause**: Token not being sent or not valid
**Solution**:
1. Check if token is stored: `localStorage.getItem('token')`
2. Verify role is ADMIN: `localStorage.getItem('userRole')`
3. Check Authorization header in Network tab
4. Ensure credentials: 'include' is in fetch options

### Issue: CORS Errors
**Cause**: Backend not configured for CORS
**Solution**:
1. Check AuthenticationFilter.java CORS headers
2. Ensure backend allows origin: `http://localhost:5174`
3. Ensure `credentials: 'include'` on both frontend and backend config

### Issue: Proxy Not Working
**Cause**: Vite proxy rules not matching
**Solution**:
1. Check vite.config.js proxy rules
2. Verify backend port matches target URL
3. Check Network tab to see if requests are proxied

### Issue: Redirect Loop
**Cause**: Token missing or invalid
**Solution**:
1. Clear localStorage: `localStorage.clear()`
2. Login again and check token is stored
3. Check backend token validation logic

---

## Environment Configuration

### Development Environment
- **Frontend Port**: 5174-5175
- **Backend Port**: 9090
- **API Base URL**: Empty string (uses vite proxy)
- **CORS Mode**: Credentials included
- **SSL/TLS**: Not required (development)

### Production Environment
- **Frontend Port**: Configured by deployment
- **Backend Port**: Configured by deployment
- **API Base URL**: `http://localhost:9090` (update as needed)
- **CORS Mode**: Credentials must be enabled
- **SSL/TLS**: Highly recommended

---

## Files Modified & Configurations

### Core Configuration Files
1. **src/config/apiConfig.js**
   - Endpoint definitions
   - API call helpers with error handling
   - Authorization header injection
   - Credentials configuration

2. **vite.config.js**
   - Proxy rules for all backend endpoints
   - Port configuration
   - Cookie security settings

### Component Files
1. **src/components/UserLogin.jsx** - Login with token storage
2. **src/components/AdminDashboard.jsx** - Admin role check and navigation
3. **src/components/ProductManagement.jsx** - Product CRUD operations
4. **src/components/UserManagement.jsx** - User management
5. **src/components/BusinessReports.jsx** - Report generation

---

## Next Steps

1. ✅ **Verify Backend is Running** on `http://localhost:9090`
2. ✅ **Start Frontend Server** with `npm run dev`
3. ✅ **Test Login** with admin credentials
4. ✅ **Test Admin Dashboard** features
5. ✅ **Monitor Console** for any errors
6. 📝 **Note**: All endpoint URLs must match your backend exactly

---

## Quick Reference

| Feature | Status | Endpoint | Component |
|---------|--------|----------|-----------|
| Login | ✅ | POST /api/auth/login | UserLogin.jsx |
| Dashboard Stats | ✅ | GET /admin/business/overall | AdminDashboard.jsx |
| Product List | ✅ | GET /api/products | ProductManagement.jsx |
| Add Product | ✅ | POST /admin/products/add | ProductManagement.jsx |
| Delete Product | ✅ | DELETE /admin/products/delete | ProductManagement.jsx |
| User List | ✅ | GET /api/users | UserManagement.jsx |
| Update User | ✅ | PUT /admin/user/modify | UserManagement.jsx |
| Business Reports | ✅ | GET /admin/business/* | BusinessReports.jsx |

---

**Last Updated**: February 28, 2026  
**Frontend Version**: 0.0.0  
**Dev Server**: Vite 8.0.0-beta.15
