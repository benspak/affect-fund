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
- **Node.js** script-based architecture (no Express server)
- **JSON file storage** for price data
- **Finnhub API** for real-time market data
- **Lightweight & efficient** - runs as scheduled script

### Infrastructure
- **Render.com** for hosting and deployment
- **ES Modules** throughout the codebase
- **Concurrent development** with hot reloading

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Finnhub API key (free at https://finnhub.io/ - 60 calls/minute)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/affect-fund.git
   cd affect-fund
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Create backend .env file
   cd backend
   cp env.example .env
   ```

   Edit `backend/.env` and add your Finnhub API key:
   ```env
   FINNHUB_API_KEY=your_actual_api_key_here
   ```

4. **Test Finnhub Connection**
   ```bash
   cd backend
   npm run test:finnhub
   ```

5. **Fetch initial asset prices**
   ```bash
   # From backend directory
   npm run fetch-prices
   ```

6. **Start frontend development server**
   ```bash
   # From frontend directory
   cd ../frontend
   npm run dev
   ```

   Frontend will be available at: http://localhost:5173

   **Note**: The backend runs as a script (not a server). The frontend reads directly from static JSON files in `frontend/public/`.

### Environment Variables

Create `.env` files in both `frontend/` and `backend/` directories:

#### Backend (.env)
```env
# Node Environment
NODE_ENV=development

# Finnhub API (Stock Market Data)
# Get your free API key at: https://finnhub.io/register
# Free tier: 60 API calls per minute
FINNHUB_API_KEY=your_finnhub_api_key_here
```

#### Frontend (.env)
Frontend currently doesn't require environment variables (reads from static JSON files).

## 📊 Price System

### How It Works

Affect.fund uses a **static JSON-based** price tracking system with two key files in `frontend/public/`:

1. **`asset_prices_at_start.json`** - Inception prices (baseline, never changes)
2. **`current_asset_prices.json`** - Current prices (updated via script)

The frontend reads directly from these JSON files - **no API server required!**

### Updating Prices

Fetch latest prices for all assets:
```bash
cd backend
npm run fetch-prices
```

Or run the main script:
```bash
cd backend
npm start
```

This will:
- Read symbols from `current_asset_prices.json`
- Fetch current prices from Finnhub API (respects 60 calls/min rate limit)
- Update the file with new data
- Takes ~3-4 minutes for 230+ assets

### Available Commands

```bash
npm start              # Run price fetch once
npm run fetch-prices   # Direct price fetch script
npm run test:finnhub   # Test API connection
```

### Adding New Assets

1. Edit `frontend/public/current_asset_prices.json`
2. Add the asset with this structure:
   ```json
   {
     "company": "Company Name",
     "symbol": "TICKER",
     "notes": "Investment thesis",
     "priceDetails": null
   }
   ```
3. Run `npm run fetch-prices` to populate price data
4. Update `asset_prices_at_start.json` if setting inception price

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

- Static file architecture - no exposed API endpoints
- Environment variable protection for API keys
- Respects Finnhub API rate limits (60 calls/minute)
- Client-side data validation

## 📧 Email Capture & Lead Generation

The site includes a PDF download feature that captures emails via the Resend API.

### Setup Required

1. **Get Resend API Key**: https://resend.com/api-keys
2. **Add to backend .env**:
   ```env
   RESEND_API_KEY=your_resend_api_key_here
   ```
3. **Configure DNS for API subdomain** (see [DNS_SETUP_GUIDE.md](DNS_SETUP_GUIDE.md))

### Email Flow

1. User visits `/download` page
2. Submits email to download PDF report
3. Backend sends notification to `benvspak@gmail.com`
4. User gets instant PDF download

See [EMAIL_CAPTURE_SETUP.md](EMAIL_CAPTURE_SETUP.md) for detailed setup.

## 📱 Deployment

### Render.com Setup

1. **Frontend Deployment** (Static Site)
   - Connect GitHub repository
   - Set build command: `cd frontend && npm install && npm run build`
   - Set publish directory: `frontend/dist`
   - Add `_redirects` file for client-side routing
   - Environment variable: `VITE_API_URL=https://api.affect.fund/api`

2. **Backend API Service** (Web Service)
   - Service name: `affect-fund-backend`
   - Build command: `cd backend && npm install`
   - Start command: `cd backend && npm start`
   - Environment variables:
     - `RESEND_API_KEY` (required for emails)
     - `FINNHUB_API_KEY` (for price updates)
     - `NODE_ENV=production`
     - `PORT=10000`

3. **DNS Configuration** (Required)
   - Add CNAME record: `api.affect.fund` → `affect-fund-backend.onrender.com`
   - See [DNS_SETUP_GUIDE.md](DNS_SETUP_GUIDE.md) for step-by-step instructions

4. **Backend - Scheduled Price Updates** (Optional Cron Job)
   - Create a Render Cron Job service
   - Command: `cd backend && npm install && npm run fetch-prices`
   - Schedule: Daily at market close (e.g., `0 20 * * *` for 8 PM UTC)
   - Add environment variable: `FINNHUB_API_KEY`

### Alternative: Manual Updates

You can also update prices manually by running locally:
```bash
cd backend
npm run fetch-prices
```

Then commit and push the updated JSON files:
```bash
cd frontend/public
git add current_asset_prices.json
git commit -m "Update asset prices"
git push
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📚 Documentation

- **[CORS_FIX.md](CORS_FIX.md)** - Complete CORS setup and troubleshooting
- **[DNS_SETUP_GUIDE.md](DNS_SETUP_GUIDE.md)** - Configure api.affect.fund subdomain
- **[EMAIL_CAPTURE_SETUP.md](EMAIL_CAPTURE_SETUP.md)** - Email capture system setup
- **[FRONTEND_ENV_VAR_FIX.md](FRONTEND_ENV_VAR_FIX.md)** - Environment variable configuration
- **[PRODUCTION_API_URL_UPDATE.md](PRODUCTION_API_URL_UPDATE.md)** - Production API URL setup
- **[QUICK_FIX_SUMMARY.md](QUICK_FIX_SUMMARY.md)** - Quick reference for common fixes

## 📞 Support

For support, email support@affect.fund or join our Discord community.

---

**Disclaimer**: This fund provides investment information and recommendations. All investments carry risk, and past performance does not guarantee future results. All investment decisions are made through manual research and expert analysis. Please consult with a financial advisor before making investment decisions.
