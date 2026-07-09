# Testing Checklist

Use this checklist to verify that the frontend-backend connection is working correctly.

## Prerequisites Check

- [ ] Node.js is installed (v16 or higher)
- [ ] Backend dependencies installed (`cd backend && npm install`)
- [ ] Frontend dependencies installed (`npm install` from root)
- [ ] MongoDB Atlas connection string is in `backend/.env`
- [ ] All required environment variables are set

## Backend Testing

### 1. Backend Starts Successfully
```bash
cd backend
npm run dev
```

**Expected Output:**
```
✅ MongoDB connected
🚀 Server listening on port 5000
```

- [ ] Backend starts without errors
- [ ] MongoDB connection successful
- [ ] Server listening on port 5000

### 2. Test Root Endpoint
```bash
curl http://localhost:5000
```

**Expected Output:**
```
🛡️ Cybercrime Reporting Server is running
```

- [ ] Returns correct message
- [ ] No CORS errors
- [ ] Response is received

### 3. Test API Endpoints
```bash
# Test endpoint
curl http://localhost:5000/api/test

# Auth endpoint (should return unauthorized)
curl http://localhost:5000/api/auth/me
```

- [ ] Test endpoint responds
- [ ] Auth endpoints require authentication
- [ ] No server errors in terminal

## Frontend Testing

### 1. Frontend Starts Successfully
```bash
npm run dev
```

**Expected Output:**
```
➜  Local:   http://localhost:8080/
➜  Network: use --host to expose
```

- [ ] Frontend starts without errors
- [ ] Vite dev server running
- [ ] Hot Module Replacement (HMR) working

### 2. Access Frontend
Open browser to `http://localhost:8080`

- [ ] Page loads successfully
- [ ] No console errors
- [ ] Landing page displays

### 3. Test Proxy Configuration
```bash
curl http://localhost:8080/api/test
```

- [ ] Request reaches backend through proxy
- [ ] Response is received
- [ ] No CORS errors

## Integration Testing

### 1. Browser Console Check
1. Open DevTools (F12)
2. Go to Console tab
3. Check for errors

- [ ] No JavaScript errors
- [ ] No failed network requests
- [ ] No CORS errors

### 2. Network Tab Check
1. Open DevTools Network tab
2. Try to login or register
3. Check API calls

- [ ] API calls go to `/api/*` endpoints
- [ ] Requests include proper headers
- [ ] Responses are received

### 3. Authentication Flow
1. Navigate to login page
2. Try to login
3. Check network requests

**Expected Behavior:**
- [ ] POST request to `/api/auth/login`
- [ ] Token is returned
- [ ] Token is stored in localStorage
- [ ] Subsequent requests include Authorization header

### 4. Test API Service
Open browser console and run:
```javascript
// Check if api service exists
import('./src/services/api.js').then(api => {
  console.log('API service loaded:', api);

  // Test a GET request
  api.apiGet('/api/test').then(response => {
    console.log('API Response:', response);
  });
});
```

- [ ] API service imports correctly
- [ ] apiGet function works
- [ ] Response is received

## File Verification

### 1. Environment Files
```bash
# Check frontend .env
cat .env

# Check backend .env
cat backend/.env
```

- [ ] `.env` exists in root with `VITE_API_URL=http://localhost:5000`
- [ ] `backend/.env` exists with all required variables
- [ ] No syntax errors in .env files

### 2. Configuration Files
```bash
# Check vite config
cat vite.config.ts | grep -A 10 "proxy"

# Check package.json
cat package.json
cat backend/package.json
```

- [ ] Vite proxy configuration is present
- [ ] All dependencies are listed
- [ ] Scripts are defined correctly

### 3. Service Files
```bash
# Check API service
ls -la src/services/api.ts

# Check integration example
ls -la src/services/apiIntegrationExample.ts
```

- [ ] `api.ts` exists and has correct exports
- [ ] `apiIntegrationExample.ts` exists
- [ ] No TypeScript errors

## Functional Testing

### 1. User Registration
1. Go to registration page
2. Fill in details
3. Submit form

**Expected:**
- [ ] POST request to `/api/auth/register`
- [ ] Token received and stored
- [ ] User is redirected to dashboard

### 2. User Login
1. Go to login page
2. Enter credentials
3. Submit form

**Expected:**
- [ ] POST request to `/api/auth/login`
- [ ] Token received and stored
- [ ] User is authenticated
- [ ] Redirected to appropriate dashboard

### 3. Submit Complaint
1. Login as citizen
2. Go to complaint form
3. Fill in details
4. Submit

**Expected:**
- [ ] POST request to `/api/complaints`
- [ ] Files uploaded if attached
- [ ] Success message displayed
- [ ] Complaint appears in list

### 4. View Complaints
1. Login as user
2. Navigate to complaints page

**Expected:**
- [ ] GET request to `/api/complaints/user/:id` or `/api/complaints`
- [ ] Complaints are displayed
- [ ] Data matches backend

## Error Handling

### 1. Test Invalid Credentials
1. Try to login with wrong password

**Expected:**
- [ ] Error message displayed
- [ ] No token stored
- [ ] User stays on login page

### 2. Test Unauthorized Access
1. Logout
2. Try to access protected route

**Expected:**
- [ ] Redirected to login
- [ ] No data leak
- [ ] Error message shown

### 3. Test Network Error
1. Stop backend server
2. Try to make API call

**Expected:**
- [ ] Error message displayed
- [ ] User is notified
- [ ] No crash

## Performance Check

### 1. Load Time
- [ ] Frontend loads in < 3 seconds
- [ ] API requests complete in < 2 seconds
- [ ] No unnecessary requests

### 2. Hot Module Replacement
1. Edit a React component
2. Save file

**Expected:**
- [ ] Changes reflect immediately
- [ ] No full page reload
- [ ] State is preserved

## Security Check

### 1. Token Handling
1. Login
2. Check localStorage

**Expected:**
- [ ] Token is stored securely
- [ ] Token is not logged to console
- [ ] Token is sent in headers

### 2. CORS Configuration
1. Check Network tab
2. Look at response headers

**Expected:**
- [ ] CORS headers present
- [ ] Only allowed origins accepted
- [ ] No CORS errors

### 3. Authentication
1. Access protected route without token
2. Try to access other user's data

**Expected:**
- [ ] Access denied
- [ ] Proper error messages
- [ ] No data leak

## Documentation Check

- [ ] QUICKSTART.md is clear and accurate
- [ ] CONNECTION_GUIDE.md covers all endpoints
- [ ] SETUP_SUMMARY.md reflects current setup
- [ ] apiIntegrationExample.ts has working examples
- [ ] README.md links to all docs

## Final Verification

### Before Deployment
- [ ] All tests passing
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Environment variables documented
- [ ] .env files in .gitignore
- [ ] Sensitive data removed from code

### Production Ready
- [ ] Backend runs on production server
- [ ] Frontend builds successfully (`npm run build`)
- [ ] Environment variables set for production
- [ ] HTTPS enabled
- [ ] Database backups configured

---

## Troubleshooting

If any test fails, refer to:
1. [QUICKSTART.md](./QUICKSTART.md) - Common issues section
2. [CONNECTION_GUIDE.md](./CONNECTION_GUIDE.md) - Troubleshooting section
3. Backend terminal for error logs
4. Browser console for frontend errors

## Notes

- Run tests in order listed
- Check off each item as you complete it
- Document any issues or deviations
- Update this checklist if you add new features

**Testing Date**: __________
**Tested By**: __________
**Status**: ☐ Pass ☐ Fail ☐ Partial
**Notes**: _________________________________
