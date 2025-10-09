# Fix 404 Error on /news Route - Render.com Configuration

## Problem
Navigating to `/news` or other routes shows 404 in production on Render.com, but works fine in development.

## Root Cause
The `render.yaml` file has the correct SPA routing configuration, BUT Render might not be applying it. This happens when:
1. The service was created manually in the Render dashboard (not from render.yaml)
2. Dashboard settings override the yaml file
3. The service needs to be reconfigured

## Solution Options

### Option 1: Verify Render Dashboard Settings (Recommended First Step)

1. Go to https://dashboard.render.com
2. Click on your `affect-fund-frontend` service
3. Go to **Settings** tab
4. Scroll down to **Redirects/Rewrites** section
5. **Check if there's a rewrite rule configured:**
   - If NO rules exist, ADD this rule:
     - **Source:** `/*`
     - **Destination:** `/index.html`
     - **Type:** Rewrite
   - If a different rule exists, UPDATE it to the above

6. Click **Save Changes**
7. The service will automatically redeploy

### Option 2: Recreate Service from render.yaml

If Option 1 doesn't work, the service might not be linked to your render.yaml file.

1. Go to https://dashboard.render.com
2. Click **New +** → **Blueprint**
3. Connect your GitHub repository: `affect.fund`
4. Render will detect the `render.yaml` file
5. Click **Apply** to create services based on the yaml
6. This will create a new frontend service with the correct routing configuration

**Note:** You may need to delete the old frontend service first to avoid conflicts.

### Option 3: Manual Configuration Check

Verify these settings in your Render frontend service dashboard:

**Settings to Check:**
- **Environment:** Should be `Static Site`
- **Build Command:** `cd frontend && npm install && npm run build`
- **Publish Directory:** `frontend/dist`
- **Rewrites/Redirects:** Should have `/* → /index.html` (Rewrite)

If any of these are wrong, update them and save.

## Quick Test After Fix

After applying any of the above solutions:

1. Wait for deployment to complete (check the **Events** tab)
2. Clear your browser cache or use Incognito mode
3. Test these URLs:
   - `https://your-app.onrender.com/news` ✓
   - `https://your-app.onrender.com/pulse` ✓
   - `https://your-app.onrender.com/news/entrepreneur` ✓

All should load without 404 errors.

## Why render.yaml Might Not Be Working

Render only applies `render.yaml` configuration when you:
- Create a service using the "Blueprint" method
- Deploy from a render.yaml file

If your service was created manually (using "New Static Site"), the yaml file is **not** automatically applied. You need to either:
- Manually add the settings (Option 1)
- Recreate from Blueprint (Option 2)

## Files Already Updated

The following files have been updated (minimal changes):
- `frontend/public/_redirects` - Cleaned up spacing
- `frontend/package.json` - Added `preview:prod` script for local testing

These changes are minor and optional. The main fix is in the Render dashboard configuration.

## Next Steps

1. Try **Option 1** first (add rewrite rule in dashboard)
2. If that doesn't work, try **Option 2** (recreate from Blueprint)
3. Test all routes after deployment completes
4. If issues persist, check the Render build logs for errors

## Additional Debug Steps

If the issue persists after trying the above:

1. **Check Build Logs:**
   - In Render dashboard → your frontend service → "Logs" tab
   - Look for any errors during build or deployment

2. **Verify dist folder contents:**
   - The build logs should show that `_redirects` and `index.html` are in the output

3. **Check for CDN caching:**
   - Render has a CDN that might cache 404 responses
   - Try appending `?v=2` to the URL to bypass cache
   - Example: `https://your-app.onrender.com/news?v=2`

4. **Test from different networks/devices:**
   - Rule out local DNS or browser caching issues

## Important Notes

- The `render.yaml` file is already correctly configured ✓
- The React Router setup is correct ✓
- The Vite build configuration is correct ✓
- **The issue is in the Render service configuration, not the code**

## Contact Render Support (If All Else Fails)

If none of the above solutions work, you may need to contact Render support with this info:
- Service name: `affect-fund-frontend`
- Issue: SPA routing - client-side routes return 404
- Expected: All routes should serve `index.html` with 200 status
- Configuration: render.yaml exists with correct rewrite rules
