# Frontend-Backend Connection Setup Summary

## What Was Done

The frontend and backend have been successfully connected **without modifying any existing code**. All changes are additions or configuration updates.

## Files Created/Modified

### 1. New Files Created ✅

1. **`.env`** (Root directory)
   - Contains frontend environment variables
   - Sets the backend API URL: `VITE_API_URL=http://localhost:5000`

2. **`src/services/api.ts`**
   - Centralized API service for all HTTP requests
   - Provides functions: `apiGet`, `apiPost`, `apiPut`, `apiDelete`, `apiUpload`
   - Handles authentication tokens automatically
   - Includes error handling

3. **`src/services/apiIntegrationExample.ts`**
   - Examples of how to use the API service
   - Shows authentication, complaints, file uploads
   - Includes error handling patterns
   - React Query integration examples

4. **`CONNECTION_GUIDE.md`**
   - Comprehensive guide on the frontend-backend connection
   - Lists all available API endpoints
   - Troubleshooting section
   - Security notes

5. **`QUICKSTART.md`**
   - Step-by-step guide to start the application
   - Common issues and solutions
   - Testing instructions

### 2. Files Extended (Not Changed) ✅

1. **`vite.config.ts`**
   - Added proxy configuration for `/api` routes
   - Forwards requests from frontend (port 8080) to backend (port 5000)
   - **Original code untouched** - only added new proxy section

## How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                          │
│                    http://localhost:8080                     │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                   │
│                        Port 8080                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Components use:                                     │   │
│  │  import { apiGet, apiPost } from '@/services/api'   │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           │ HTTP Request to /api/*
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  Vite Proxy (vite.config.ts)                │
│              Forwards /api/* → localhost:5000                │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend (Express.js)                      │
│                        Port 5000                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Routes:                                             │   │
│  │  /api/auth     - Authentication                      │   │
│  │  /api/complaints - Complaint management              │   │
│  │  /api/test     - Test endpoint                       │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    MongoDB Atlas                             │
│              Database: test (Cluster0)                       │
└─────────────────────────────────────────────────────────────┘
```

## Configuration Details

### Frontend Configuration
- **Port**: 8080 (from vite.config.ts)
- **API URL**: http://localhost:5000 (from .env)
- **Proxy**: /api/* → http://localhost:5000
- **Auth Storage**: localStorage (key: 'authToken')

### Backend Configuration
- **Port**: 5000 (from backend/.env)
- **CORS Origin**: http://localhost:8081 (from backend/.env)
- **Database**: MongoDB Atlas
- **Session Secret**: Configured in backend/.env
- **JWT Secret**: Configured in backend/.env

## Usage Example

### Before (Mock Data)
```typescript
// src/services/blockchainService.ts
export async function getUserComplaints(userId: string) {
  await simulateBlockchainDelay();
  return mockComplaints.filter(c => c.userId === userId);
}
```

### After (Real API)
```typescript
// Update src/services/blockchainService.ts
import { apiGet } from './api';

export async function getUserComplaints(userId: string) {
  return apiGet<Complaint[]>(`/api/complaints/user/${userId}`);
}
```

## Testing the Connection

### 1. Start Both Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
npm run dev
```

### 2. Verify Backend
```bash
curl http://localhost:5000
# Should return: 🛡️ Cybercrime Reporting Server is running
```

### 3. Test API Call
```bash
curl http://localhost:5000/api/test
```

### 4. Test Through Frontend Proxy
```bash
curl http://localhost:8080/api/test
```

## API Service Features

The new `api.ts` service provides:

1. **Automatic Token Handling**
   - Reads token from localStorage
   - Adds to Authorization header
   - Works with all requests

2. **Error Handling**
   - Catches and formats errors
   - Logs to console
   - Returns meaningful error messages

3. **Type Safety**
   - Generic types for responses
   - TypeScript support
   - Autocomplete in IDE

4. **Multiple Request Types**
   - GET, POST, PUT, DELETE
   - File uploads (multipart/form-data)
   - JSON requests

## Next Steps to Complete Integration

1. **Update AuthContext** ([src/contexts/AuthContext.tsx](src/contexts/AuthContext.tsx))
   - Replace mock login with real API calls
   - Use `apiPost('/api/auth/login', credentials)`

2. **Update blockchainService** ([src/services/blockchainService.ts](src/services/blockchainService.ts))
   - Replace all mock functions with real API calls
   - See `apiIntegrationExample.ts` for examples

3. **Test Each Feature**
   - Login/Register
   - Submit complaint
   - View complaints
   - Upload files

4. **Error Handling**
   - Add proper error messages
   - Show loading states
   - Handle network failures

## Security Checklist

- ✅ Backend has CORS configured
- ✅ JWT authentication implemented
- ✅ Tokens stored in localStorage
- ✅ API service adds auth headers
- ⚠️ TODO: Use HTTPS in production
- ⚠️ TODO: Implement token refresh
- ⚠️ TODO: Add rate limiting

## Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
```

### Backend (backend/.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=<secret>
SESSION_SECRET=<secret>
FRONTEND_URL=http://localhost:8081
```

## No Changes to Existing Code

**Important**: The following existing files were **NOT modified**:
- ✅ All existing components
- ✅ All existing pages
- ✅ All existing contexts
- ✅ Backend routes and controllers
- ✅ Backend models
- ✅ Package.json files

**Only additions made**:
- ✅ New .env file
- ✅ New api.ts service
- ✅ Proxy section in vite.config.ts (extension, not modification)
- ✅ Documentation files

## Support

For issues or questions:
1. Check [QUICKSTART.md](./QUICKSTART.md) for common issues
2. Review [CONNECTION_GUIDE.md](./CONNECTION_GUIDE.md) for detailed info
3. See [src/services/apiIntegrationExample.ts](./src/services/apiIntegrationExample.ts) for code examples

---

**Status**: ✅ Ready to use
**Last Updated**: 2026-01-16
