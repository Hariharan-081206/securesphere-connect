# Quick Start Guide

Follow these steps to run the SecureSphere Connect application with the frontend and backend connected.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn package manager

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd ..
npm install
```

## Step 2: Configure Environment Variables

The environment files are already set up:

### Backend (.env exists in `backend/` folder)
Make sure these are configured:
- `MONGO_URI` - Your MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Backend port (default: 5000)
- `FRONTEND_URL` - Frontend URL (default: http://localhost:8081)

### Frontend (.env in root folder - already created)
```env
VITE_API_URL=http://localhost:5000
```

## Step 3: Start the Application

### Terminal 1 - Start Backend
```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB connected
🚀 Server listening on port 5000
```

### Terminal 2 - Start Frontend
```bash
# From the root directory
npm run dev
```

You should see:
```
  ➜  Local:   http://localhost:8080/
  ➜  Network: use --host to expose
```

## Step 4: Access the Application

Open your browser and navigate to:
```
http://localhost:8080
```

## Testing the Connection

### Test 1: Check Backend Status
Open a new terminal and run:
```bash
curl http://localhost:5000
```

You should see:
```
🛡️ Cybercrime Reporting Server is running
```

### Test 2: Check API Endpoints
```bash
# Test the test endpoint
curl http://localhost:5000/api/test

# Test through frontend proxy
curl http://localhost:8080/api/test
```

### Test 3: Verify Frontend-Backend Connection
1. Open the browser console (F12)
2. Navigate to the login page
3. Try to login - check the Network tab for API calls to `/api/auth/login`

## Common Issues and Solutions

### Issue: Backend won't start
**Error**: `MongoDB connection failed`

**Solution**:
- Check your `MONGO_URI` in `backend/.env`
- Verify your MongoDB Atlas IP whitelist includes your IP
- Test the connection string with MongoDB Compass

### Issue: Frontend can't connect to backend
**Error**: `Failed to fetch` or `Network Error`

**Solution**:
- Verify backend is running on port 5000
- Check `VITE_API_URL` in `.env`
- Clear browser cache and restart dev server

### Issue: CORS errors
**Error**: `Access to fetch blocked by CORS policy`

**Solution**:
- Check `FRONTEND_URL` in `backend/.env` matches your frontend URL
- Restart the backend server after changing .env files

### Issue: Port already in use
**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

## Next Steps

Now that the connection is working:

1. **Test Authentication**: Try registering and logging in
2. **Submit a Complaint**: Test the complaint submission form
3. **Check the Database**: Verify data is being saved to MongoDB
4. **Integrate Real APIs**: Replace mock functions in `blockchainService.ts` with real API calls (see `apiIntegrationExample.ts`)

## Development Workflow

1. Make changes to backend code → Backend auto-restarts (nodemon)
2. Make changes to frontend code → Frontend auto-reloads (Vite HMR)
3. Both servers run independently and communicate via HTTP

## API Documentation

See [CONNECTION_GUIDE.md](./CONNECTION_GUIDE.md) for:
- Available API endpoints
- How to use the API service
- Authentication flow
- File upload examples

## Integration Examples

See [src/services/apiIntegrationExample.ts](./src/services/apiIntegrationExample.ts) for:
- Login/Register examples
- Complaint submission
- File upload
- Error handling patterns
- React Query integration

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Check the backend terminal for server errors
3. Verify all environment variables are set correctly
4. Ensure MongoDB is accessible
5. Clear browser cache and localStorage

Happy coding! 🚀
