# Production API URL Update Summary

## ✅ What Changed

Updated the production API URL from the Render subdomain to your custom domain.

**Before:**
```
Frontend → https://affect-fund-backend.onrender.com/api
```

**After:**
```
Frontend → https://api.affect.fund/api (Clean, professional URL)
          ↓
          https://affect-fund-backend.onrender.com (Behind the scenes)
```

## 📝 Files Modified

### 1. `render.yaml`
- ✅ Updated `VITE_API_URL` from `https://affect-fund-backend.onrender.com/api`
- ✅ Now uses: `https://api.affect.fund/api`

### 2. `frontend/env.example`
- ✅ Updated production URL comment
- ✅ Now references: `https://api.affect.fund/api`

### 3. `backend/server.js`
- ✅ Added `https://api.affect.fund` to CORS allowed origins
- ✅ Ensures API accepts requests from the new subdomain

### 4. Documentation
- ✅ Updated `CORS_FIX.md` with DNS requirements
- ✅ Updated `QUICK_FIX_SUMMARY.md` with DNS setup
- ✅ Created `DNS_SETUP_GUIDE.md` with complete instructions
- ✅ Updated `README.md` with deployment info

## 🌐 DNS Setup Required

**Critical:** You must add a CNAME record to your DNS before this will work!

```
Type:   CNAME
Name:   api
Value:  affect-fund-backend.onrender.com
TTL:    3600 (or Auto)
```

See **[DNS_SETUP_GUIDE.md](DNS_SETUP_GUIDE.md)** for detailed instructions.

## 🚀 Deployment Steps

### Step 1: Configure DNS (Do This First!)

1. Log in to your domain registrar (where you manage affect.fund)
2. Go to DNS settings
3. Add the CNAME record shown above
4. Wait 5-30 minutes for propagation

**Verify DNS:**
```bash
dig api.affect.fund CNAME
# Should show: api.affect.fund. 3600 IN CNAME affect-fund-backend.onrender.com.
```

### Step 2: Deploy Code Changes

```bash
git add .
git commit -m "Update production API URL to api.affect.fund"
git push origin main
```

Render will automatically:
- Deploy backend with updated CORS
- Build frontend with new API URL

### Step 3: Verify Everything Works

**Test API Health:**
```bash
curl https://api.affect.fund/api/health
```

**Test Frontend:**
Visit: https://affect.fund/download

## ⏱️ Timeline

| Task | Time | Status |
|------|------|--------|
| DNS CNAME setup | 2 minutes | ⏳ You need to do this |
| DNS propagation | 5-30 minutes | ⏳ Automatic |
| Code deployment | Now | ✅ Ready to push |
| Render build | 3-5 minutes | ⏳ After git push |
| **Total** | **10-40 minutes** | |

## 🎯 Benefits

### Before (Render Subdomain)
- ❌ Long, technical URL: `affect-fund-backend.onrender.com`
- ❌ Exposed hosting provider
- ❌ Less professional appearance
- ❌ Harder to remember

### After (Custom Subdomain)
- ✅ Clean, professional URL: `api.affect.fund`
- ✅ Branded domain
- ✅ Professional appearance
- ✅ Easy to remember and share
- ✅ Can migrate backends without changing frontend

## 🔍 Testing Checklist

After deployment and DNS propagation:

- [ ] DNS resolves correctly: `dig api.affect.fund CNAME`
- [ ] API health endpoint works: `curl https://api.affect.fund/api/health`
- [ ] SSL certificate is active (browser shows padlock)
- [ ] Frontend loads: https://affect.fund
- [ ] Email submission works: https://affect.fund/download
- [ ] No CORS errors in browser console

## 🆘 Troubleshooting

### DNS not resolving?
- Wait 30 more minutes for propagation
- Check CNAME record is correct in DNS settings
- Use `dig api.affect.fund CNAME` to verify

### SSL certificate error?
- Wait a few minutes - Render auto-provisions SSL
- Check Render dashboard for SSL status

### Still seeing old URL errors?
- Hard refresh browser: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Win)
- Clear browser cache
- Check backend is deployed in Render dashboard

### CORS errors?
- Verify backend has latest code with `api.affect.fund` in CORS origins
- Check backend logs in Render dashboard

## 📚 Related Documentation

- **[DNS_SETUP_GUIDE.md](DNS_SETUP_GUIDE.md)** - Complete DNS configuration guide
- **[CORS_FIX.md](CORS_FIX.md)** - Full CORS setup documentation
- **[QUICK_FIX_SUMMARY.md](QUICK_FIX_SUMMARY.md)** - Quick reference
- **[README.md](README.md)** - Project overview and setup

## 🎉 After Completion

Your API infrastructure will be:

```
Production URLs:
├── Frontend:  https://affect.fund
├── API:       https://api.affect.fund
│              └── /api/health         (Health check)
│              └── /api/submit-email   (Email capture)
└── Backend:   https://affect-fund-backend.onrender.com (still works)
```

Clean, professional, and production-ready! 🚀

---

**Next Step:** Configure DNS (see [DNS_SETUP_GUIDE.md](DNS_SETUP_GUIDE.md)) then deploy!
