# 🌐 DNS Setup Guide for api.affect.fund

## Overview

Your frontend will now call `https://api.affect.fund/api` instead of the Render subdomain. This provides a cleaner, more professional API URL structure.

## Required DNS Configuration

You need to add a CNAME record to point `api.affect.fund` to your Render backend service.

### DNS Record Details

| Field | Value |
|-------|-------|
| **Type** | CNAME |
| **Name** | `api` |
| **Value/Target** | `affect-fund-backend.onrender.com` |
| **TTL** | `3600` (or leave as Auto/Default) |

## Step-by-Step Setup

### Option 1: Using Your Domain Registrar (Most Common)

If you registered `affect.fund` through a registrar like:
- **Namecheap**
- **GoDaddy**
- **Google Domains**
- **Cloudflare**
- **etc.**

**Steps:**

1. **Log in to your domain registrar**
   - Go to where you registered `affect.fund`

2. **Navigate to DNS Settings**
   - Look for: "DNS", "DNS Management", "Advanced DNS", or "Name Servers"

3. **Add a new CNAME Record**
   - Click "Add Record" or "Add New Record"
   - Select type: **CNAME**
   - Host/Name: **api**
   - Target/Value: **affect-fund-backend.onrender.com**
   - TTL: Leave as default or set to 3600
   - Click Save

4. **Wait for DNS Propagation**
   - Usually takes 5-30 minutes
   - Can take up to 48 hours in rare cases

### Option 2: Using Render Custom Domains (Alternative)

If you prefer, you can also configure this through Render:

1. Go to your Render Dashboard
2. Select the `affect-fund-backend` service
3. Go to "Settings" tab
4. Scroll to "Custom Domains"
5. Click "Add Custom Domain"
6. Enter: `api.affect.fund`
7. Render will show you the DNS records to add
8. Add those records to your domain registrar
9. Wait for verification

## Verification Steps

### 1. Check DNS Propagation

Wait a few minutes after adding the CNAME, then check:

**Using Online Tool:**
- Visit: https://www.whatsmydns.net/
- Enter: `api.affect.fund`
- Type: CNAME
- Click "Search"
- Should show: `affect-fund-backend.onrender.com`

**Using Command Line (Terminal):**
```bash
# macOS/Linux
dig api.affect.fund CNAME

# Should show:
# api.affect.fund. 3600 IN CNAME affect-fund-backend.onrender.com.
```

**Using nslookup:**
```bash
nslookup api.affect.fund

# Should eventually resolve to Render's IP
```

### 2. Test API Health Endpoint

Once DNS is propagated:

```bash
curl https://api.affect.fund/api/health
```

Should return:
```json
{"status":"ok","timestamp":"2025-10-09T..."}
```

**Or visit in browser:**
https://api.affect.fund/api/health

### 3. Test Frontend Email Submission

1. Deploy your latest changes first (see below)
2. Visit: https://affect.fund/download
3. Enter an email and submit
4. Should work without CORS errors! 🎉

## Deploy Order

Follow this order for smooth deployment:

### Step 1: Set Up DNS First (Recommended)
```bash
# Add CNAME record as described above
# Wait 5-10 minutes for propagation
# Verify with: dig api.affect.fund CNAME
```

### Step 2: Deploy Code Changes
```bash
git add .
git commit -m "Update API URL to use api.affect.fund subdomain"
git push origin main
```

Render will auto-deploy both services.

### Step 3: Verify Everything Works
```bash
# Test backend health
curl https://api.affect.fund/api/health

# Test frontend (in browser)
# Visit: https://affect.fund/download
```

## Common Issues & Solutions

### Issue 1: "DNS not found" or "NXDOMAIN"

**Cause:** DNS hasn't propagated yet, or CNAME wasn't added correctly

**Solution:**
- Check your CNAME record in DNS settings
- Ensure it's `api` (not `api.affect.fund`)
- Wait 10-30 more minutes
- Clear your DNS cache: `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` (macOS)

### Issue 2: "SSL certificate error"

**Cause:** SSL cert not ready for new subdomain

**Solution:**
- Wait a few minutes - Render auto-provisions SSL
- Check Render dashboard for SSL status
- Can take 10-15 minutes after DNS propagates

### Issue 3: "404 Not Found" on api.affect.fund

**Cause:** Backend not deployed or CNAME pointing wrong

**Solution:**
- Verify CNAME points to `affect-fund-backend.onrender.com`
- Check backend is deployed and running in Render dashboard
- Test direct URL: https://affect-fund-backend.onrender.com/api/health

### Issue 4: CORS errors still appearing

**Cause:** Old frontend code cached, or backend not deployed

**Solution:**
- Hard refresh browser: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Check backend CORS config includes `api.affect.fund`
- Verify backend is deployed with latest code

## Example DNS Configurations

### Namecheap
```
Type: CNAME Record
Host: api
Value: affect-fund-backend.onrender.com
TTL: Automatic
```

### Cloudflare
```
Type: CNAME
Name: api
Target: affect-fund-backend.onrender.com
Proxy status: DNS only (gray cloud)
TTL: Auto
```

### GoDaddy
```
Type: CNAME
Name: api
Value: affect-fund-backend.onrender.com
TTL: 1 Hour
```

## After Setup

Once everything is working:

✅ Frontend: `https://affect.fund`
✅ API: `https://api.affect.fund`
✅ Backend Health: `https://api.affect.fund/api/health`

Your API will be accessible at the clean URL: **api.affect.fund**

Both URLs will work:
- ✅ `https://api.affect.fund/api/submit-email` (public-facing)
- ✅ `https://affect-fund-backend.onrender.com/api/submit-email` (direct)

## Need Help?

If you're stuck:
1. Check the CNAME is correct in your DNS provider
2. Wait 30 minutes for full propagation
3. Test with: `dig api.affect.fund CNAME`
4. Check Render dashboard for backend deployment status
5. Look for errors in Render logs

The most common issue is simply waiting for DNS to propagate! ⏰
