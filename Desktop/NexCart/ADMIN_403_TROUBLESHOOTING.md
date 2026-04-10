# Admin 403 Forbidden - Technical Troubleshooting Guide

## Understanding the 403 Error Flow

```
Admin Login (with valid credentials)
         ↓
Role stored as 'ADMIN' ✓
Token stored in localStorage ✓
         ↓
User redirected to /admin/dashboard ✓
         ↓
AdminDashboard renders ✓
         ↓
ProductManagement/UserManagement data fetch
         ↓
API Request: GET /api/products
     Headers:
     - Authorization: Bearer <token>
     - Content-Type: application/json
     - [Cookies included via credentials: 'include']
         ↓
Backend AuthenticationFilter
    1. Extracts token from Authorization header
    2. Validates token
    3. Gets username from token
    4. Looks up user in database
    5. Checks user.role == Role.ADMIN
    6. Allows/denies based on role
         ↓
403 Forbidden Response → Means token validation failed OR user role is not ADMIN
```

## Diagnosis Steps

### 1. **Check Browser DevTools Console**
Open DevTools (F12) → Console tab and look for debug messages:

```javascript
// Should see these debug messages:
[apiCall] url http://localhost:9090/api/products
[apiCall] method GET
[apiCall] has Authorization header true ← CRITICAL: Must be true
[apiCall] token exists (first 10 chars) eyJhbGciOi…
```

**If you see `has Authorization header false`:**
- Token is not stored in localStorage
- Check that login actually saved the token (see step 3 below)

### 2. **Verify Token in LocalStorage**
In DevTools Console, run:
```javascript
localStorage.getItem('token')
localStorage.getItem('userRole')
localStorage.getItem('username')
```

**Expected:**
```
token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."  ← Should be long JWT token
userRole: "ADMIN"
username: "admin_username"
```

### 3. **Check Login Response**
After login, check DevTools Network tab → find the `/api/auth/login` request → Response tab

**Expected response:**
```json
{
  "message": "Login successful",
  "role": "ADMIN",
  "username": "admin_user",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  // OR
  "accessToken": "...",
  // OR
  "jwt": "..."
}
```

**If token is missing from response:**
- Backend may not be returning token field
- Check what fields backend actually returns
- May need to update token extraction logic in UserLogin.jsx

### 4. **Verify Backend Authentication Filter**
The backend AuthenticationFilter logs should show:
```
Token extracted: eyJhbGciOi… (should not be null)
Authenticated User: admin_user, Role: ADMIN
```

**If token is null:**
- Authorization header not being received by backend
- Check CORS configuration

### 5. **Test Direct API Call from Console**
In DevTools Console, test the API call manually:
```javascript
const token = localStorage.getItem('token');
fetch('http://localhost:9090/api/products', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  credentials: 'include'
})
.then(r => r.json())
.then(d => console.log('Success:', d))
.catch(e => console.error('Error:', e))
```

This helps isolate if the issue is in React component code or backend authentication.

## Common Issues & Solutions

### Issue 1: Token Not Stored
**Symptom:** localStorage.getItem('token') returns null

**Solution:**
1. Verify backend login endpoint returns token:
   - Check `/api/auth/login` response in Network tab
   - Ensure response includes `token`, `accessToken`, or `jwt` field
2. Update token field names in UserLogin.jsx if backend uses different name

### Issue 2: Wrong Authorization Header Format
**Symptom:** Token exists but 403 still returned

**Check:**
```javascript
// In console, verify header format:
const token = localStorage.getItem('token');
console.log(`Bearer ${token}`.substring(0, 50))
// Should show: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Solution:**
- Ensure backend expects `Bearer <token>` format
- Some backends expect different format (check AuthenticationFilter.java)

### Issue 3: CORS Blocking Credentials
**Symptom:** Browser console shows CORS error despite 403

**Check:**
- Backend response headers should include:
  ```
  Access-Control-Allow-Origin: http://localhost:5174
  Access-Control-Allow-Credentials: true
  Access-Control-Allow-Headers: Content-Type, Authorization
  ```

**Solution:**
- Verify CORS configuration in backend
- Check setCORSHeaders() method in AuthenticationFilter

### Issue 4: Role Field Name Mismatch
**Symptom:** Login succeeds but redirects to wrong page

**Solution:**
1. Check what value login response returns for role
2. Update role extraction in UserLogin.jsx:
   ```javascript
   const { role, userRole, admin, ROLE } = resp.data;
   const userRole = role || userRole || admin;
   ```

## Network Tab Analysis

### Expected 200 Response Sequence
1. POST /api/auth/login → 200 (returns role, token)
2. GET /api/products → 200 (contains product list)
3. GET /api/users → 200 (contains user list)

### Actual 403 Error Sequence
1. POST /api/auth/login → 200 ✓
2. GET /api/products → 403 ✗

**Check Request Headers for failed call:**
- Should have: `Authorization: Bearer eyJhbGc...`
- Should NOT have: `Authorization: undefined` or missing entirely

## Backend Token Validation Checklist

Ensure backend is:
- ✓ Extracting token from Authorization header (Bearer <token>)
- ✓ Validating token signature (JWT validation)
- ✓ Extracting username from token claims
- ✓ Looking up user in database
- ✓ Checking user role matches required role
- ✓ Setting CORS headers correctly
- ✓ Returning proper error messages (401 vs 403)

## Final Verification

After all fixes, reload page and complete login flow:

1. **Open DevTools Console**
2. **Login with admin credentials**
3. **Verify console shows:**
   - Login response with token ✓
   - Token stored in localStorage ✓
   - Authorization header present in API calls ✓
   - No 403 errors in Network tab ✓
4. **Navigate to admin dashboard**
5. **Verify all tabs load data:**
   - Products tab → loads products
   - Users tab → loads users
   - Reports tab → loads reports
6. **Check Network tab** → All API calls should return 200

## Still Having Issues?

1. **Clear all local storage:**
   ```javascript
   localStorage.clear()
   ```
   Then reload and login again

2. **Check backend logs** for detailed authentication errors

3. **Verify database:** Ensure user has ADMIN role in database

4. **Test with curl/Postman:**
   ```bash
   curl -H "Authorization: Bearer <your_token>" \
        http://localhost:9090/api/products
   ```

5. **Enable backend debug logging** for detailed token validation steps
