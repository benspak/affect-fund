# Finnhub Price Monitoring Setup

This service automatically fetches real-time stock prices from Finnhub API for all symbols in `Assets_to_watch.csv` and updates them every 30 minutes.

## 🚀 Quick Start

### 1. Get Finnhub API Key

1. Go to [Finnhub.io](https://finnhub.io/)
2. Sign up for a free account
3. Navigate to Dashboard to get your API key
4. Free tier includes: **60 API calls/minute**

### 2. Configure Environment

Add your Finnhub API key to your `.env` file:

```bash
FINNHUB_API_KEY=your_actual_finnhub_api_key_here
```

### 3. Start the Server

```bash
cd backend
npm run dev
```

The price monitoring service will:
- ✅ Test the Finnhub connection on startup
- ✅ Fetch prices immediately for all symbols
- ✅ Schedule automatic updates every 30 minutes
- ✅ Skip invalid symbols (crypto, private companies, indices)

## 📊 API Endpoints

### Get All Prices

```bash
GET /api/prices
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "symbol": "AAPL",
      "currentPrice": 175.43,
      "change": 2.15,
      "percentChange": 1.24,
      "highPrice": 176.12,
      "lowPrice": 174.28,
      "openPrice": 174.50,
      "previousClose": 173.28,
      "timestamp": 1704729600000
    }
  ],
  "lastUpdate": "2025-04-27T10:30:00.000Z",
  "count": 150
}
```

### Get Single Symbol Price

```bash
GET /api/prices/AAPL
```

**Response:**
```json
{
  "success": true,
  "data": {
    "symbol": "AAPL",
    "currentPrice": 175.43,
    "change": 2.15,
    "percentChange": 1.24,
    "highPrice": 176.12,
    "lowPrice": 174.28,
    "openPrice": 174.50,
    "previousClose": 173.28,
    "timestamp": 1704729600000
  }
}
```

### Get Top Movers (Gainers & Losers)

```bash
GET /api/prices/market/movers
```

**Response:**
```json
{
  "success": true,
  "data": {
    "topGainers": [...],
    "topLosers": [...],
    "lastUpdate": "2025-04-27T10:30:00.000Z"
  }
}
```

## 🔧 Technical Details

### Architecture

```
backend/
├── services/
│   └── finnhubService.js    # Finnhub API client with rate limiting
├── utils/
│   └── csvParser.js          # CSV parsing and symbol extraction
├── jobs/
│   └── priceMonitor.js       # Cron job and in-memory cache
└── index.js                  # Main server with API endpoints
```

### Rate Limiting

The service includes built-in rate limiting:
- **1 second delay** between API requests (free tier safe)
- Handles 60 calls/minute max (Finnhub free tier limit)
- Automatic error handling for rate limit errors

### Symbol Filtering

The CSV parser automatically skips:
- ❌ Cryptocurrencies (BTC, ETH, SOL, XRP, BONK)
- ❌ Private companies (no ticker)
- ❌ Indices (S&P 500, etc.)
- ❌ Invalid symbols with special characters

### Cron Schedule

```javascript
// Runs once per day at 9:00 AM
'0 9 * * *'
```

**Schedule:**
- Once daily at 9:00 AM local server time
- Perfect for daily market analysis and reports

## 📈 Data Storage

Currently uses **in-memory storage** for fast access. The prices are stored in RAM and reset on server restart.

### Upgrade to Database (Optional)

For production, consider storing prices in MongoDB:

```javascript
// Example MongoDB schema
const PriceSchema = new mongoose.Schema({
  symbol: String,
  currentPrice: Number,
  change: Number,
  percentChange: Number,
  timestamp: Date
})
```

## 🧪 Testing

Test the endpoints:

```bash
# Test health
curl http://localhost:5001/api/health

# Test all prices
curl http://localhost:5001/api/prices

# Test single symbol
curl http://localhost:5001/api/prices/AAPL

# Test market movers
curl http://localhost:5001/api/prices/market/movers
```

## ⚠️ Limitations

### Free Tier Limits:
- 60 API calls per minute
- 30 calls per second
- Approximately 1000+ calls per day

### Current Solution:
With ~200 symbols and updates once per day:
- **200 symbols × 1 update/day = 200 calls/day**
- ✅ Well within free tier limits!

### If You Need More Frequent Updates:
1. **Upgrade to paid plan** ($59.99/month for 300 calls/minute)
2. **Update specific symbols** more frequently based on portfolio importance
3. **Use WebSocket** for real-time data (paid feature)

## 🚀 Production Deployment

### Environment Variables

```bash
NODE_ENV=production
FINNHUB_API_KEY=your_production_api_key
PORT=5001
```

### Recommended Setup

1. **Use PM2** for process management
2. **Enable logging** to file
3. **Add monitoring** for failed API calls
4. **Set up alerts** for rate limit warnings
5. **Consider Redis** for distributed caching

### PM2 Setup

```bash
# Install PM2
npm install -g pm2

# Start server
pm2 start index.js --name "affect-fund-api"

# View logs
pm2 logs affect-fund-api

# Monitor
pm2 monit
```

## 💡 Future Enhancements

- [ ] Add WebSocket support for real-time updates
- [ ] Implement database persistence (MongoDB)
- [ ] Add historical price tracking
- [ ] Create price alerts system
- [ ] Add technical indicators (RSI, MACD, etc.)
- [ ] Implement caching layer (Redis)
- [ ] Add bulk update optimization
- [ ] Create admin dashboard for monitoring

## 📞 Support

For Finnhub API documentation: https://finnhub.io/docs/api/quote

For issues or questions, contact the development team.
