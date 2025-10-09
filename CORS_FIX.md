# CORS Error Fix - Complete Solution

## Problem Summary
Your production frontend at `https://affect.fund` was trying to access the backend at `http://localhost:3001`, which caused a CORS error. The issue had multiple components:

1. Frontend was hardcoded to use localhost
2. Backend CORS wasn't configured for production domains
3. Backend deployment wasn't running the API server
4. Port inconsistencies between development and production

## Changes Made

### 1. Backend Server (`backend/server.js`)
✅ **Added proper CORS configuration** with allowed origins:
- `http://localhost:3000` (Vite dev server)
- `http://localhost:5173` (Alternative Vite port)
- `https://affect.fund` (Production)
- `https://www.affect.fund` (Production with www)

✅ **Updated default PORT** from 3001 to 5001 for consistency

### 2. Backend Package.json (`backend/package.json`)
✅ **Changed `npm start` to run `server.js`** instead of `index.js`
- Before: `npm start` ran connection tests
- After: `npm start` runs the API server

### 3. Frontend DownloadReport Component (`frontend/src/pages/DownloadReport.jsx`)
✅ **Updated to use environment variable** for API URL:
```javascript
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'
```

### 4. Render Deployment Configuration (`render.yaml`)
✅ **Backend PORT** changed from 5001 to 10000 (Render's default)
✅ **Added VITE_API_URL** environment variable for frontend build:
```yaml
envVars:
  - key: VITE_API_URL
    value: https://affect-fund-backend.onrender.com/api
```

### 5. Backend Environment Example (`backend/env.example`)
✅ **Updated default PORT** from 3001 to 5001 for local development

## What You Need To Do Next

### Step 1: Set Up Backend Environment Variables (If Not Already Done)

Create `backend/.env` from the example:
```bash
cd backend
cp env.example .env
```

Edit `backend/.env` and add your actual API keys:
```env
NODE_ENV=development
PORT=5001
FINNHUB_API_KEY=your_actual_finnhub_api_key
RESEND_API_KEY=your_actual_resend_api_key
```

### Step 2: Set Up Frontend Environment Variables (For Local Development)

Create `frontend/.env`:
```bash
cd frontend
cp env.example .env
```

Edit `frontend/.env` to use local backend:
```env
VITE_API_URL=http://localhost:5001/api
```

### Step 3: Configure Render Environment Variables

In your Render dashboard:

**For Backend Service (`affect-fund-backend`):**
1. Go to Environment Variables
2. Add these if not already present:
   - `RESEND_API_KEY` = your_actual_resend_api_key
   - `FINNHUB_API_KEY` = your_actual_finnhub_api_key
   - `NODE_ENV` = production
   - `PORT` = 10000

**For Frontend Service (`affect-fund-frontend`):**
1. The `VITE_API_URL` should already be set via `render.yaml`
2. Verify it's set to: `https://api.affect.fund/api`

### Step 4: Test Locally

1. **Start the backend:**
   ```bash
   cd backend
   npm start
   ```
   Should see: `🚀 Affect.Fund API Server` on port 5001

2. **Start the frontend (in another terminal):**
   ```bash
   cd frontend
   npm run dev
   ```
   Should start on port 3000

3. **Test the email submission** at: http://localhost:3000/download

### Step 5: Deploy to Render

```bash
git add .
git commit -m "Fix CORS issues and configure proper API endpoints"
git push origin main
```

Render will automatically:
1. Deploy the backend with proper CORS settings
2. Build the frontend with the production API URL
3. Make the services communicate correctly

### Step 6: Verify Production

1. Visit: https://affect.fund/download
2. Enter an email and submit
3. Should work without CORS errors

## How It Works Now

### Development (Local)
```
Frontend (localhost:3000)
  ↓
Backend (localhost:5001)
  ↓
Resend API (sends email)
```

### Production (Render)
```
Frontend (affect.fund)
  ↓
Backend (api.affect.fund → affect-fund-backend.onrender.com)
  ↓
Resend API (sends email)
```

## Troubleshooting

### Still seeing CORS errors?
1. Check backend logs in Render dashboard
2. Verify `RESEND_API_KEY` is set in Render environment variables
3. Make sure backend is actually deployed and running
4. Check the backend URL in the error message

### Backend not starting?
1. Verify all environment variables are set in Render
2. Check Render build logs for errors
3. Ensure `affect-fund-secrets` group exists in Render

### Email not sending?
1. Verify your Resend API key is valid
2. Check that `onboarding@affect.fund` is verified in Resend
3. Look at backend logs for detailed error messages

## Backend URL Reference

The backend should be accessible at:
- **Development:** http://localhost:5001
- **Production (Public):** https://api.affect.fund
- **Production (Direct):** https://affect-fund-backend.onrender.com

Health check endpoint:
- GET `/api/health` - Returns server status

## Files Changed Summary

- ✅ `backend/server.js` - CORS config + PORT update
- ✅ `backend/package.json` - Start script update
- ✅ `backend/env.example` - PORT update
- ✅ `frontend/src/pages/DownloadReport.jsx` - Environment variable usage
- ✅ `render.yaml` - Backend PORT + Frontend env var

## Next Steps for Production

1. **Verify Resend Domain**: Make sure `affect.fund` is verified in Resend
2. **Update Email From Address**: Currently using `onboarding@affect.fund`
3. **Monitor Backend**: Check Render logs after deployment
4. **Test Email Flow**: Submit a test email through production

---

## DNS Configuration Required

To use `api.affect.fund`, you need to set up a CNAME record in your DNS:

**DNS Record:**
- **Type:** CNAME
- **Name:** api
- **Value:** affect-fund-backend.onrender.com
- **TTL:** 3600 (or Auto)

**Steps:**
1. Go to your domain registrar's DNS settings (where you manage affect.fund)
2. Add a new CNAME record as shown above
3. Wait for DNS propagation (can take 5-60 minutes)
4. Verify by visiting: https://api.affect.fund/api/health

**Note:** The backend will be accessible at both:
- `https://api.affect.fund` (public-facing, clean URL)
- `https://affect-fund-backend.onrender.com` (direct Render URL, still works)
