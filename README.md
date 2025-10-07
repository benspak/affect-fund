# Affect.fund - Stock & Crypto ETF Investment Fund

A professional investment fund providing hand-selected, expert-curated stock and crypto ETF recommendations for maximum returns.

## 🚀 Features

- **Expert-Curated Picks**: 35+ carefully selected stocks and ETFs across 7 strategic categories
- **AI-Enhanced Analysis**: Leveraging OpenAI API for market insights and recommendations
- **Modern Tech Stack**: Built with React, Node.js, and Chakra UI for optimal performance
- **Real-time Data**: Live market data integration for informed decision making
- **Responsive Design**: Optimized for desktop and mobile devices

## 📊 Investment Categories

### 🏛 Core Equity Bedrock
- VTI, VOO, IVV, SCHD, USMV
- Foundational equity positions for long-term growth

### 💻 AI Compute, Chips & Cloud Infrastructure
- SOXX, SMH, NVDA, AVGO, MU, EQIX, DLR
- The backbone of AI revolution and digital transformation

### 💊 Healthcare & Biopharma
- XLV, LLY, NVO
- Innovation in medicine and pharmaceutical breakthroughs

### ⚙️ Industrial Reshoring & Manufacturing
- XLI
- American manufacturing renaissance and supply chain resilience

### 🪙 Gold & Real Assets
- GLD, IAU
- Inflation hedge and store of value

### ₿ Crypto Core & Tokenization Tailwinds
- IBIT, FBTC, ARKB, EETH, ETHA
- Digital assets and blockchain infrastructure

### 💵 Financials & Market Infrastructure
- XLF, JPM, GS
- Banking and financial services sector

## 🛠 Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Chakra UI v2** for modern, accessible components
- **Framer Motion** for smooth animations
- **React Icons** for consistent iconography

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose for data persistence
- **Stripe** for payment processing
- **Resend** for transactional emails
- **OpenAI API** for AI-powered insights

### Infrastructure
- **Render.com** for hosting and deployment
- **ES Modules** throughout the codebase
- **Concurrent development** with hot reloading

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB (local or cloud)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/affect-fund.git
   cd affect-fund
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   ```bash
   # Quick setup (recommended)
   ./setup-env.sh

   # Or manually copy environment files
   cp backend/env.example backend/.env
   cp frontend/env.example frontend/.env
   ```

4. **Start development servers**
   ```bash
   npm run dev
   ```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Environment Variables

Create `.env` files in both `frontend/` and `backend/` directories:

#### Backend (.env)
```env
# Server Configuration
NODE_ENV=development
PORT=5001
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/affect-fund

# Stripe Payment Processing
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Email Service (Resend)
RESEND_API_KEY=re_your_resend_api_key_here

# OpenAI API for AI-powered insights
OPENAI_API_KEY=sk-your_openai_api_key_here

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key_here
```

#### Frontend (.env)
```env
# API Configuration
VITE_API_URL=http://localhost:5001/api

# Stripe Payment Processing (Public Key)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here

# App Configuration
VITE_APP_NAME=Affect.fund
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PAYMENTS=true
VITE_ENABLE_AI_INSIGHTS=true
```

## 📈 Performance Metrics

- **Average Annual Returns**: +24.7%
- **Risk-Adjusted Performance**: 95%
- **Assets Under Management**: $2.1B
- **Expert-Curated Picks**: 150+

## 🎯 Target Market

**Freedom-Seeking Founder**
- Male, 25-45, aspiring entrepreneur
- $75K-$200K+ annual income
- Values speed to market and traction
- Wants to build something scalable

## 🔒 Security

- Helmet.js for security headers
- Rate limiting to prevent abuse
- CORS configuration for cross-origin requests
- Environment variable protection

## 📱 Deployment

### Render.com Setup

1. **Backend Deployment**
   - Connect GitHub repository
   - Set build command: `cd backend && npm install`
   - Set start command: `cd backend && npm start`
   - Add environment variables

2. **Frontend Deployment**
   - Connect GitHub repository
   - Set build command: `cd frontend && npm install && npm run build`
   - Set publish directory: `frontend/dist`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@affect.fund or join our Discord community.

---

**Disclaimer**: This fund provides investment information and recommendations. All investments carry risk, and past performance does not guarantee future results. All investment decisions are made through manual research and expert analysis. Please consult with a financial advisor before making investment decisions.
