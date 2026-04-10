# Admin 403 Error - Detailed Debugging Checklist

## Issue Summary
Even though admin role is stored and recognized, API calls are getting 403 (Forbidden) responses.

## Critical Debugging Steps (In Order)

### Step 1: Clear Everything and Start Fresh
1. Close the browser entirely
2. Delete all localStorage data:
   ```javascript
   // Run this in browser console
   localStorage.clear()
   ```
3. Restart the dev server: Stop and restart `npm run dev`
4. Open browser to `http://localhost:5173`

### Step 2: Login and Check Token Storage
1. Login with admin credentials
2. Immediately after login (in the console), run:
   ```javascript
   console.log('Token:', localStorage.getItem('token'));
   console.log('Role:', localStorage.getItem('userRole'));
   console.log('Username:', localStorage.getItem('username'));
   ```

**Expected Output:**
```
Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (a very long string)
Role: ADMIN
Username: [whatever admin username is]
```

**If token is missing or null:**
- Login didn't return a token
- Check login response: Go to Network tab → find `/api/auth/login` → click Response tab
- Look for `token`, `accessToken`, or `jwt` fields in the response
- If missing, the backend login endpoint isn't returning a token

### Step 3: Check Console Debug Messages

After login, you should see messages like:
```
[apiCall] Endpoint: /api/products
[apiCall] URL: http://localhost:5174/api/products
[apiCall] Token stored: true
[apiCall] Authorization header: YES
[apiCall] Token preview: eyJhbGciOiJIUzI1NiIsInR5...
```

**What to look for:**
- `Token stored: true` - If false, token isn't in localStorage
- `Authorization header: YES` - If NO, the Authorization header isn't being set
- If Authorization header says NO, that's the problem

### Step 4: Check Network Tab
1. Open DevTools → Network tab
2. Login again
3. On first API call (products, users, etc.), look at the request headers
4. Expand "Request Headers" and look for:
   ```
   Authorization: Bearer eyJhbGciOi...
   ```

**Expected:**
- `Authorization: Bearer [long token string]`

**If missing:**
- The Authorization header isn't being sent
- This could mean the proxy isn't forwarding it
- Or the fetch isn't including it

### Step 5: Check the Actual API Response
In Network tab, look at the 403 response:
- Click the failed `/api/products` request
- Go to Response tab
- Look at the error message from backend

**Common responses:**
- `"Unauthorized: Invalid or missing token"` → Token not received by backend
- `"Forbidden: Admin access required"` → Token received but user isn't ADMIN
- `"Unauthorized: User not found"` → Token is valid but user deleted

### Step 6: Manual Fetch Test in Console
Test the API call manually from console to isolate the variables:

```javascript
const token = localStorage.getItem('token');
const url = 'http://localhost:5174/api/products';

fetch(url, {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  credentials: 'include'
})
.then(r => {
  console.log('Status:', r.status);
  console.log('Headers:', {
    'content-type': r.headers.get('content-type'),
    'authorization': r.headers.get('authorization')
  });
  return r.json();
})
.then(d => console.log('Response:', d))
.catch(e => console.error('Failed:', e));
```

If this works, the issue is in the apiCall helper function.
If this also fails with 403, the issue is backend authentication.

## Expected Debug Output During Normal Flow

**After login:**
```
login response data: {...role: 'ADMIN', token: 'eyJ...', ...}
storing userRole: ADMIN
storing username: admin_user
storing auth token: eyJ...
token stored and retrieved: true length: 250
attempting to verify session by fetching products
session verification successful
Redirecting to admin dashboard
```

**When products tab loads:**
```
AdminDashboard - checking auth:
  stored role: ADMIN
  stored username: admin_user
  token exists: true
  token preview: eyJhbGciOiJIUzI1IiwiYSJ...

ProductManagement - token check: exists= true length= 250
ProductManagement.fetchProducts - token: exists (250 chars)

[apiCall] Endpoint: /api/products
[apiCall] URL: http://localhost:5174/api/products
[apiCall] Token stored: true
[apiCall] Authorization header: YES
[apiCall] Token preview: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9Wk...
[apiCall] Full headers: {Content-Type: 'application/json', Authorization: 'Bearer eyJ...'}
[apiCall] Fetch options: {method: 'GET', headers: {...}, credentials: 'include'}

ProductManagement - fetched 5 products
```

## Common Issues & Solutions

### Issue: "Authorization: NO" in debug logs
- Token isn't saved in localStorage
- Solution: Check login response for token field

### Issue: Token shows in log but request fails with 403
- Token is being saved but backend doesn't recognize it
- Solution: Check if login endpoint is returning the correct token format
- Or check if backend ValidateToken() is working correctly

### Issue: Manual fetch in console works, but app fails
- The apiCall helper has a bug
- Solution: Check that apiConfig.js changes are actually being used

### Issue: All previous issues check out but still 403
- Backend role check failing
- Solution: Login to database and verify user role is set to ADMIN (not 'Admin' or admin)

## File Locations to Check
- Login endpoint response: Network tab → `/api/auth/login` → Response
- Token storage: Console → `localStorage.getItem('token')`
- API call headers: Network tab → any API request → Request Headers
- Component logs: Browser console → filter by [apiCall]

## Next Steps Based on Findings

**If token is missing:** Ensure login response includes token field
**If Authorization header is NO:** Debug why apiCall isn't setting header  
**If Authorization header is YES but 403 still:** Backend validation issue (role, token format, or expired token)
**If manual fetch works but app fails:** apiConfig.js not being used or has unintended overrides
