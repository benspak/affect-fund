# Environment Setup Guide

This guide will help you set up all the necessary environment variables and API keys for the Affect.fund application.

## 🚀 Quick Setup

Run the automated setup script:
```bash
./setup-env.sh
```

This will copy the example environment files and create backup files if they already exist.

## 🔑 Required API Keys

### 1. Stripe (Payment Processing)
- **Purpose**: Handle payments, subscriptions, and billing
- **Get API Keys**: https://stripe.com/docs/keys
- **Required Keys**:
  - Backend: `STRIPE_SECRET_KEY` (starts with `sk_test_` or `sk_live_`)
  - Frontend: `VITE_STRIPE_PUBLISHABLE_KEY` (starts with `pk_test_` or `pk_live_`)
  - Backend: `STRIPE_WEBHOOK_SECRET` (starts with `whsec_`)

### 2. Resend (Email Service)
- **Purpose**: Send transactional emails, notifications
- **Get API Key**: https://resend.com/api-keys
- **Required Key**: `RESEND_API_KEY` (starts with `re_`)

### 3. OpenAI (AI Insights)
- **Purpose**: AI-powered investment insights and recommendations
- **Get API Key**: https://platform.openai.com/api-keys
- **Required Key**: `OPENAI_API_KEY` (starts with `sk-`)

### 4. MongoDB (Database)
- **Purpose**: Store user data, portfolios, and application state
- **Get Connection String**: https://cloud.mongodb.com/
- **Required Key**: `MONGODB_URI`

### 5. Market Data APIs (Optional but Recommended)

#### Alpha Vantage
- **Purpose**: Stock market data and real-time quotes
- **Get API Key**: https://www.alphavantage.co/support/#api-key
- **Required Key**: `ALPHA_VANTAGE_API_KEY`

#### Polygon.io
- **Purpose**: Advanced market data and historical data
- **Get API Key**: https://polygon.io/dashboard
- **Required Key**: `POLYGON_API_KEY`

#### CoinMarketCap
- **Purpose**: Cryptocurrency market data
- **Get API Key**: https://coinmarketcap.com/api/
- **Required Key**: `COINMARKETCAP_API_KEY`

## 📁 Environment File Structure

### Backend (`backend/.env`)
```env
# Server Configuration
NODE_ENV=development
PORT=5001
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/affect-fund

# Stripe Payment Processing
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email Service (Resend)
RESEND_API_KEY=re_...

# OpenAI API
OPENAI_API_KEY=sk-...

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Security
CORS_ORIGIN=http://localhost:3000

# External APIs
ALPHA_VANTAGE_API_KEY=your_key_here
POLYGON_API_KEY=your_key_here
COINMARKETCAP_API_KEY=your_key_here
```

### Frontend (`frontend/.env`)
```env
# API Configuration
VITE_API_URL=http://localhost:5001/api

# Stripe Payment Processing (Public Key)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

# App Configuration
VITE_APP_NAME=Affect.fund
VITE_APP_VERSION=1.0.0
VITE_APP_DESCRIPTION=Stock & Crypto ETF Investment Fund

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PAYMENTS=true
VITE_ENABLE_AI_INSIGHTS=true
VITE_ENABLE_SOCIAL_LOGIN=false

# External Services
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_SENTRY_DSN=https://your_sentry_dsn_here

# Social Media
VITE_TWITTER_URL=https://twitter.com/affect_fund
VITE_LINKEDIN_URL=https://linkedin.com/company/affect-fund
VITE_DISCORD_URL=https://discord.gg/affect-fund

# Contact Information
VITE_SUPPORT_EMAIL=support@affect.fund
VITE_CONTACT_EMAIL=contact@affect.fund
```

## 🔒 Security Best Practices

1. **Never commit `.env` files to version control**
2. **Use different keys for development and production**
3. **Rotate API keys regularly**
4. **Use environment-specific configurations**
5. **Validate all environment variables on startup**

## 🚀 Production Deployment

### Render.com Environment Variables
When deploying to Render.com, add these environment variables in the dashboard:

#### Backend Service
```
NODE_ENV=production
PORT=5001
MONGODB_URI=mongodb+srv://...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
RESEND_API_KEY=re_...
OPENAI_API_KEY=sk-...
JWT_SECRET=your_production_jwt_secret
FRONTEND_URL=https://affect.fund
```

#### Frontend Service
```
VITE_API_URL=https://affect-fund-backend.onrender.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
VITE_APP_NAME=Affect.fund
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PAYMENTS=true
VITE_ENABLE_AI_INSIGHTS=true
```

## 🧪 Testing Environment

For testing, you can use:
- Stripe test keys (start with `sk_test_` and `pk_test_`)
- MongoDB local instance or Atlas free tier
- OpenAI API with usage limits
- Resend free tier (100 emails/day)

## ❓ Troubleshooting

### Common Issues

1. **Port 5000 already in use**
   - Solution: Change `PORT=5001` in backend/.env

2. **CORS errors**
   - Solution: Update `CORS_ORIGIN` in backend/.env

3. **API key not working**
   - Solution: Verify the key format and permissions

4. **Database connection failed**
   - Solution: Check MongoDB URI and network connectivity

### Getting Help

- Check the logs: `npm run dev`
- Verify environment variables are loaded
- Test API endpoints individually
- Check API key permissions and quotas

## 📞 Support

If you need help setting up your environment:
- Email: support@affect.fund
- Discord: https://discord.gg/affect-fund
- Documentation: https://docs.affect.fund
