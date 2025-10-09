# Frontend Environment Variable Fix

## Problem

Production frontend was still trying to connect to `http://localhost:5001/api` even though the environment variable was set in `render.yaml`. This caused:

```
POST http://localhost:5001/api/submit-email net::ERR_CONNECTION_REFUSED
```

## Root Cause

**Vite environment variables must be available at BUILD time**, not runtime. Render's `envVars` for static sites aren't always exposed during the build process, causing the environment variable to be undefined when the build runs.

## Solution Implemented

Implemented a **two-layer approach** to ensure the correct API URL is always used:

### Layer 1: Inline Environment Variable in Build Command

Updated `render.yaml` to inline the environment variable directly in the build command:

```yaml
buildCommand: cd frontend && npm install && VITE_API_URL=https://api.affect.fund/api npm run build
```

This guarantees the environment variable is available when Vite builds the app.

### Layer 2: Runtime Hostname Detection (Fallback)

Added intelligent runtime detection in `DownloadReport.jsx`:

```javascript
const getApiUrl = () => {
  // First, try environment variable (set at build time)
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL
  }

  // Fallback: detect production vs development by hostname
  const hostname = window.location.hostname
  if (hostname === 'affect.fund' || hostname === 'www.affect.fund') {
    return 'https://api.affect.fund/api'
  }

  // Default to localhost for local development
  return 'http://localhost:5001/api'
}
```

This provides a safety net that works even if the build-time variable fails.

## Benefits

✅ **Works in all scenarios:**
- Build with env var set ✅
- Build without env var (uses hostname detection) ✅
- Local development (uses localhost) ✅
- Production (uses api.affect.fund) ✅

✅ **Debug logging** to verify which URL is being used

✅ **No hardcoded URLs** except in the fallback logic

## Testing

After deploying, open browser console at `https://affect.fund/download` and look for:

```
Using API URL: https://api.affect.fund/api
```

This confirms the correct API URL is being used.

## Files Changed

1. **render.yaml** - Inlined `VITE_API_URL` in build command
2. **frontend/src/pages/DownloadReport.jsx** - Added smart API URL detection with fallback

## How Vite Environment Variables Work

**Important:** Vite environment variables are **compile-time constants**:

1. During `npm run build`, Vite reads `import.meta.env.VITE_*` variables
2. It replaces them with their actual values in the built JavaScript
3. The built files are static and can't access environment variables at runtime
4. Therefore, env vars MUST be available during the build step

**Wrong:**
```yaml
envVars:
  - key: VITE_API_URL
    value: https://api.affect.fund/api
buildCommand: npm run build  # Env var might not be available!
```

**Right:**
```yaml
buildCommand: VITE_API_URL=https://api.affect.fund/api npm run build
```

## Deployment

```bash
git add .
git commit -m "Fix frontend API URL detection for production"
git push origin main
```

Render will rebuild the frontend with the correct API URL baked in.

## Verification Steps

1. **Deploy the changes** (push to main)
2. **Wait for Render build** to complete (~3-5 minutes)
3. **Visit:** https://affect.fund/download
4. **Open browser console** (F12 or Cmd+Option+I)
5. **Submit a test email**
6. **Check console** for: `Using API URL: https://api.affect.fund/api`
7. **Verify no CORS or connection errors**

## Expected Behavior

### Production (affect.fund)
- Console shows: `Using API URL: https://api.affect.fund/api`
- Form submission works without errors
- Email sent successfully

### Local Development (localhost:3000 or localhost:5173)
- Console shows: `Using API URL: http://localhost:5001/api`
- Form submission works if local backend is running
- Can test locally before deploying

## Troubleshooting

### Still seeing localhost in production?

**Clear browser cache:**
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Or clear site data in browser DevTools

**Verify build completed:**
- Check Render dashboard
- Look for "Deploy succeeded" message
- Check build logs for the new build command

### API URL correct but still getting errors?

**Check DNS:**
```bash
dig api.affect.fund CNAME
```

Should show: `api.affect.fund. 3600 IN CNAME affect-fund-backend.onrender.com`

**Check backend is running:**
```bash
curl https://api.affect.fund/api/health
```

Should return: `{"status":"ok","timestamp":"..."}`

**Check CORS:**
- Look at browser console for specific CORS error
- Verify backend includes `api.affect.fund` in allowed origins
- Check backend is deployed with latest code

### Debug logging showing wrong URL?

Check the browser console log that shows which URL is being used. This will help identify which code path is executing:

- Shows env var → Build-time variable working ✅
- Shows hostname detection → Fallback working ✅
- Shows localhost in production → Cache issue, hard refresh needed 🔄

## Production URLs Reference

After this fix:

| Environment | Frontend | API URL |
|------------|----------|---------|
| **Production** | https://affect.fund | https://api.affect.fund/api |
| **Local Dev** | http://localhost:3000 | http://localhost:5001/api |

## Additional Notes

- The debug console.log can be removed after confirming everything works
- The hostname detection is a safety net and should rarely be needed
- The build command approach is the primary, most reliable solution
- This pattern can be reused for any future API endpoints

---

**Status:** Ready to deploy! Push the changes and Render will rebuild with the fix. 🚀
