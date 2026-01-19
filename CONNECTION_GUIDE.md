# Frontend-Backend Connection Guide

This document explains how the frontend and backend are connected in the SecureSphere Connect project.

## Overview

- **Frontend**: React + Vite application running on port 8080
- **Backend**: Express.js API server running on port 5000
- **Database**: MongoDB (hosted on MongoDB Atlas)

## Configuration Files Created

### 1. `.env` (Frontend Root)
```env
VITE_API_URL=http://localhost:5000
```
This file contains the backend API URL that the frontend will use to make requests.

### 2. `vite.config.ts` (Updated)
Added proxy configuration to forward `/api` requests from the frontend to the backend:
```typescript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true,
    secure: false,
  },
}
```

### 3. `src/services/api.ts` (New)
Created a centralized API service utility with the following functions:
- `apiGet<T>(endpoint)` - GET requests
- `apiPost<T>(endpoint, data)` - POST requests
- `apiPut<T>(endpoint, data)` - PUT requests
- `apiDelete<T>(endpoint)` - DELETE requests
- `apiUpload<T>(endpoint, formData)` - File uploads

## How to Use

### Starting the Application

1. **Start the Backend**:
```bash
cd backend
npm install
npm run dev
```
The backend will start on `http://localhost:5000`

2. **Start the Frontend**:
```bash
cd ..
npm install
npm run dev
```
The frontend will start on `http://localhost:8080`

### Making API Calls in Frontend Code

Import the API service and use it to make requests:

```typescript
import { apiGet, apiPost, apiPut, apiDelete, apiUpload } from '@/services/api';

// Example: GET request
const complaints = await apiGet('/api/complaints');

// Example: POST request
const result = await apiPost('/api/auth/login', {
  email: 'user@example.com',
  password: 'password123'
});

// Example: File upload
const formData = new FormData();
formData.append('file', file);
const uploadResult = await apiUpload('/api/complaints/evidence', formData);
```

## Available Backend Endpoints

Based on the backend routes:

### Auth Routes (`/api/auth`)
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/logout` - Logout user
- GET `/api/auth/me` - Get current user

### Complaint Routes (`/api/complaints`)
- GET `/api/complaints` - Get all complaints (with role-based access)
- POST `/api/complaints` - Submit a new complaint
- GET `/api/complaints/:id` - Get a specific complaint
- PUT `/api/complaints/:id` - Update a complaint
- DELETE `/api/complaints/:id` - Delete a complaint

### Test Routes (`/api/test`)
- GET `/api/test` - Test endpoint

## Authentication

The API service automatically:
1. Retrieves the JWT token from `localStorage` (key: `authToken`)
2. Adds it to the `Authorization` header as `Bearer <token>`
3. Includes it in all API requests

To set the token after login:
```typescript
localStorage.setItem('authToken', token);
```

To remove the token on logout:
```typescript
localStorage.removeItem('authToken');
```

## CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:8081` (default in backend .env)
- The proxy in vite.config.ts forwards requests from port 8080 to 5000

## Updating the Blockchain Service

The current `src/services/blockchainService.ts` uses mock data. To connect it to the real backend:

```typescript
// Before (mock):
export async function getUserComplaints(userId: string): Promise<Complaint[]> {
  await simulateBlockchainDelay();
  return mockComplaints.filter(c => c.userId === userId);
}

// After (real API):
import { apiGet } from './api';

export async function getUserComplaints(userId: string): Promise<Complaint[]> {
  return apiGet<Complaint[]>(`/api/complaints/user/${userId}`);
}
```

## Environment Variables

### Frontend (.env)
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000)

### Backend (backend/.env)
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT tokens
- `SESSION_SECRET` - Secret for sessions
- `FRONTEND_URL` - Frontend URL for CORS (default: http://localhost:8081)
- `PINATA_API_KEY` - Pinata API key for IPFS
- `PINATA_SECRET_API_KEY` - Pinata secret key
- `RPC_URL` - Blockchain RPC URL
- `PRIVATE_KEY` - Blockchain private key

## Troubleshooting

### CORS Errors
If you see CORS errors:
1. Check that the backend is running on port 5000
2. Verify the `FRONTEND_URL` in backend/.env matches your frontend URL
3. Make sure the proxy in vite.config.ts is configured correctly

### Connection Refused
If the frontend can't connect to the backend:
1. Verify the backend is running: `npm run dev` in the backend folder
2. Check that `VITE_API_URL` in frontend .env is correct
3. Test the backend directly: `curl http://localhost:5000`

### Authentication Issues
If authentication doesn't work:
1. Check that the JWT token is stored in localStorage
2. Verify the token is being sent in the Authorization header
3. Check the backend JWT_SECRET is set correctly

## Next Steps

To fully integrate the backend with the frontend:

1. **Update AuthContext**: Modify `src/contexts/AuthContext.tsx` to use the real API endpoints
2. **Update blockchainService**: Replace mock functions with real API calls
3. **Test API endpoints**: Verify all backend routes work with the frontend
4. **Add error handling**: Implement proper error handling for failed requests
5. **Add loading states**: Show loading indicators during API calls

## Security Notes

- Never commit `.env` files with sensitive data
- Use environment variables for all secrets
- Implement proper authentication and authorization
- Validate all user inputs on both frontend and backend
- Use HTTPS in production
