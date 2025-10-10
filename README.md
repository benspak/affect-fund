# Affect.fund - Stock & Crypto ETF Investment Fund

A professional investment fund providing hand-selected, expert-curated stock and crypto ETF recommendations for maximum returns.

## 🚀 Features

- **Expert-Curated Picks**: 249 carefully selected stocks, ETFs, and crypto assets across 12+ strategic categories
- **AI-Enhanced Analysis**: Leveraging OpenAI API for market insights and recommendations
- **Modern Tech Stack**: Built with React, Node.js, and Chakra UI for optimal performance
- **Real-time Data**: Daily market data updates via Finnhub API for informed decision making
- **Responsive Design**: Optimized for desktop and mobile devices
- **Comprehensive Coverage**: Tech giants, semiconductors, crypto ETFs, healthcare, utilities, water resources, uranium, and more

## 📊 Comprehensive Asset Tracking - 249 Assets

### 🏛 Core Equity Foundation (5 assets)
- **VTI, VOO, IVV** - Broad market ETFs
- **SCHD, USMV** - Dividend and low volatility strategies
- Foundation for long-term portfolio stability

### 💻 Technology & AI Leaders (40+ assets)
- **Mega-cap Tech**: AAPL, MSFT, GOOGL, GOOG, META, AMZN
- **AI Infrastructure**: NVDA, AMD, INTC, ORCL
- **Cloud & SaaS**: CRM, SNOW, NOW, DDOG, NET, MDB
- **Semiconductors**: SOXX, SMH, XSD, TSM, AVGO, QCOM, ON, MPWR, AMAT

### 🔌 Data Centers & Infrastructure (5 assets)
- **EQIX, DLR** - Critical AI and cloud infrastructure
- **PAVE, XLU** - Infrastructure buildout and utilities
- Power the digital transformation

### 💊 Healthcare & Biotech (25+ assets)
- **Innovation Leaders**: LLY, NVO - Obesity/diabetes breakthrough drugs
- **Pharma Giants**: JNJ, PFE, AMGN, GILD, VRTX
- **MedTech**: MDT, ZBH, EW, VEEV
- **Healthcare ETFs**: XLV - Broad sector exposure
- **Gene Editing**: CRSP - CRISPR therapeutics

### 💰 Financials & Banking (20+ assets)
- **Banking Giants**: JPM, BAC, WFC, C, GS
- **Payments**: V, MA, PYPL, FI, FOUR, AXP
- **Fintech Innovation**: SOFI, SQ, COIN, PGY
- **Financial ETFs**: XLF, CBOE
- Digital transformation of money

### ₿ Crypto & Blockchain (15+ assets)
- **Bitcoin ETFs**: IBIT, FBTC, BITB, BTCO, EZBC, ARKB, HODL, BRRR, BITO
- **Ethereum ETFs**: ETHE, ETHA, EETH
- **Crypto Infrastructure**: COIN (Coinbase), GBTC
- **Blockchain ETFs**: IBAT, ARKF
- Gateway to digital asset ecosystem

### 🪙 Gold & Precious Metals (10+ assets)
- **Gold ETFs**: GLD, IAU - Inflation protection
- **Mining Giants**: BHP, RIO, VALE, FCX, AA
- **Specialty Metals**: SBSW (PGMs), MP (rare earths), AVLNF (rare earths)
- Store of value and industrial demand

### ⚡ Energy & Nuclear (15+ assets)
- **Oil Majors**: XOM, CVX, SHEL, BP
- **Uranium Leaders**: CCJ, UEC, DNN, URG
- **Uranium ETFs**: URA, URNM
- **Alternative Energy**: NEE, ENPH, FCEL
- Energy transition and nuclear revival

### 💧 Water Resources (15+ assets)
- **Water Technology**: XYL (Xylem) - Treatment and infrastructure
- **Water Utilities**: AWK, AWR, WTRG, CWT, MSEX, PCYO
- **Water ETFs**: PHO, FIW, CGW, TBLU
- **Specialty**: CDZI (water rights), GWRS, ARTNA
- Critical resource with long-term scarcity trends

### 🏭 Industrials & Materials (20+ assets)
- **Industrial ETFs**: XLI
- **Aerospace & Defense**: BA, LMT, GD, RTX
- **Logistics**: UPS, ODFL
- **Materials**: ALB, SQM (lithium), TROX, NEXA, MTRN
- **Battery Tech**: LIT ETF
- Manufacturing renaissance and supply chain

### 🛒 Consumer & Retail (25+ assets)
- **Consumer Staples**: PG, KO, PEP, GIS, CPB, KHC, SJM
- **Retail Giants**: WMT, COST, TGT, LOW, HD
- **Value Retail**: DG, DLTR, ROST
- **Food & Beverage**: TSN, BUD, DEO, STZ, ABEV, NSRGY (Nestlé)
- **Restaurants**: MCD, YUM
- Defensive positions with pricing power

### 🎮 Media, Gaming & Entertainment (10+ assets)
- **Streaming**: NFLX, SPOT, ROKU
- **Gaming**: TTWO, U (Unity), SONY
- **Social**: SNAP, PINS, MTCH
- **Legacy Media**: DIS, CMCSA
- Digital entertainment transformation

### 🏥 Managed Care & Insurance (5+ assets)
- **UNH, CVS, CNC** - Healthcare system infrastructure
- **WBA** - Retail pharmacy
- Steady cash flows and demographic tailwinds

### 🏗 Diversified Conglomerates (10+ assets)
- **Berkshire-Adjacent**: BX (Blackstone)
- **Global Giants**: LVMUY (LVMH luxury), TM (Toyota), SSNLF (Samsung)
- **Industrial Tech**: ROP, MSCI, RELX, MCO, SPGI
- Quality businesses with economic moats

### 🚀 Innovation & Growth Themes (20+ assets)
- **ARK ETFs**: ARKK, ARKG, ARKX, ARKW, ARKQ - Disruptive innovation
- **Quantum Computing**: QBTS (D-Wave)
- **Robotics & Automation**: ROK, TRMB
- **3D Printing**: PRNT ETF
- **Space**: ARKX
- **Freelance Economy**: UPWK, FVRR
- Future-focused high-growth opportunities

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
- Takes ~4-5 minutes for 249 assets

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

## 📈 Portfolio Overview

- **Total Assets Tracked**: 249 stocks, ETFs, and crypto assets
- **Market Sectors Covered**: 12+ strategic categories
- **Update Frequency**: Daily price updates via Finnhub API
- **Geographic Exposure**: Global (US, Asia, Europe, Latin America)
- **Asset Classes**: Equities, ETFs, Crypto ETFs, REITs, ADRs
- **Investment Themes**: AI/Tech, Healthcare, Energy Transition, Water Scarcity, Nuclear Revival, Digital Assets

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
