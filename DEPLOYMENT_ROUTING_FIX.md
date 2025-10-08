# React Router Deployment Fix

## Problem
React Router was not functioning properly in production because the server was returning 404 errors for client-side routes like `/assets`, `/privacy-policy`, etc.

## Solution
We've implemented the following fixes to ensure React Router works correctly on Render.com:

### 1. `render.yaml` Configuration
Created a `render.yaml` file at the project root with proper routing configuration:
- Configured frontend as a static site
- Added route rewrite rule: `/* → /index.html`
- This ensures all routes serve the React app

### 2. `_redirects` File
Created `/frontend/public/_redirects` with:
```
/*    /index.html   200
```
This is a fallback that ensures Vite includes redirect rules in the build output.

### 3. Vite Build Configuration
Updated `vite.config.js` to ensure proper build output and public file copying.

## How It Works

### Development (Local)
- React Router works out of the box with Vite's dev server
- All routes handled by React Router client-side
- No additional configuration needed

### Production (Render.com)
1. User navigates to any route (e.g., `https://affect-fund.onrender.com/assets`)
2. Server receives request for `/assets`
3. Render's rewrite rule redirects to `/index.html` (with 200 status, not 404)
4. React app loads
5. React Router reads the URL and renders the correct component
6. User sees the Assets page

## Deployment Steps

### Option 1: Using render.yaml (Recommended)
1. Push changes to your Git repository
2. In Render Dashboard, create services using "Render from YAML"
3. Point to `render.yaml` file
4. Render will auto-configure everything

### Option 2: Manual Configuration
If not using `render.yaml`, configure your Render Static Site with:

**Build Command:**
```bash
cd frontend && npm install && npm run build
```

**Publish Directory:**
```
frontend/dist
```

**Rewrite Rules:**
```
/*  /index.html  200
```

## Testing
After deployment, test these URLs directly:
- ✅ `https://your-site.onrender.com/` (home)
- ✅ `https://your-site.onrender.com/assets`
- ✅ `https://your-site.onrender.com/privacy-policy`
- ✅ `https://your-site.onrender.com/terms-of-service`
- ✅ `https://your-site.onrender.com/risk-disclosures`

All should load without 404 errors and show the correct page content.

## Routes Configured
All routes defined in `/frontend/src/App.jsx`:
- `/` - HomePage
- `/assets` - AssetsPage
- `/privacy-policy` - PrivacyPolicy
- `/terms-of-service` - TermsOfService
- `/risk-disclosures` - RiskDisclosures

## Common Issues

### Issue: 404 on Direct Navigation
**Symptom:** Clicking links works, but refreshing or direct URL access returns 404
**Solution:** Ensure rewrite rules are configured (see above)

### Issue: Assets Not Loading
**Symptom:** Page loads but CSS/JS files return 404
**Solution:** Check that `copyPublicDir: true` is set in `vite.config.js`

### Issue: Backend API Calls Failing
**Symptom:** Frontend loads but data doesn't load
**Solution:**
1. Check backend is running
2. Update API base URL in frontend code if needed
3. Ensure CORS is configured on backend

## Files Changed
- ✅ `/render.yaml` (created)
- ✅ `/frontend/public/_redirects` (created)
- ✅ `/frontend/vite.config.js` (updated)
- ✅ `/deploy.sh` (updated)

## Next Steps
1. Commit and push these changes
2. Deploy to Render.com
3. Test all routes
4. Verify navigation works correctly
