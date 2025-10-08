# 📊 Database-Backed Price Monitoring System

## 🎯 Overview

The price monitoring system has been upgraded to use a **SQLite database** for long-term storage while maintaining the **JSON file for fast caching**. The system automatically runs once per day and saves data to both storage mechanisms.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                   DAILY CRON JOB (9:00 AM)                      │
│                                                                  │
│  fetch-asset-prices.js                                          │
│  ├── Reads Assets_with_prices.json                              │
│  ├── Fetches prices from Finnhub API                            │
│  ├── Saves to JSON (frontend/public/Assets_with_prices.json)    │
│  └── Saves to SQLite Database (backend/data/price_history.db)   │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DUAL STORAGE SYSTEM                           │
│                                                                  │
│  📄 JSON File (Cache)          💾 SQLite Database               │
│  ├── Fast read access          ├── Historical data              │
│  ├── Current prices only       ├── Price trends                 │
│  └── Frontend-ready            └── Analytics & queries          │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API ENDPOINTS                                 │
│                                                                  │
│  Real-time (JSON):            Historical (Database):            │
│  GET /api/prices              GET /api/db/prices/latest         │
│  GET /api/prices/:symbol      GET /api/db/prices/history/:sym   │
│  GET /api/prices/market/movers GET /api/db/prices/stats/:sym   │
│                               GET /api/db/stats                  │
└─────────────────────────────────────────────────────────────────┘
```

## 📁 File Structure

```
backend/
├── database/
│   └── db.js                    # SQLite database module
├── data/
│   └── price_history.db         # SQLite database file (auto-created)
├── fetch-asset-prices.js        # Updated with cron + database
├── package.json                 # Updated with better-sqlite3
└── index.js                     # Updated with new API endpoints

frontend/
└── public/
    └── Assets_with_prices.json  # JSON cache (still updated)
```

## 🗄️ Database Schema

### Table: `price_history`
Stores all historical price snapshots.

```sql
CREATE TABLE price_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  symbol TEXT NOT NULL,
  company TEXT NOT NULL,
  notes TEXT,
  current_price REAL,
  change REAL,
  percent_change REAL,
  high_price REAL,
  low_price REAL,
  open_price REAL,
  previous_close REAL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(symbol, timestamp)
)
```

### Table: `latest_prices`
Stores only the most recent price for each symbol (fast lookups).

```sql
CREATE TABLE latest_prices (
  symbol TEXT PRIMARY KEY,
  company TEXT NOT NULL,
  notes TEXT,
  current_price REAL,
  change REAL,
  percent_change REAL,
  high_price REAL,
  low_price REAL,
  open_price REAL,
  previous_close REAL,
  last_updated DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd backend
npm install
```

This will install the new `better-sqlite3` package.

### 2. Start the Server

```bash
npm run dev
```

**What happens on startup:**
1. ✅ Database initializes (creates tables if needed)
2. ✅ Tests Finnhub API connection
3. ✅ Runs initial price fetch (optional - can be disabled)
4. ✅ Schedules daily cron job for 9:00 AM
5. ✅ Server ready to handle API requests

### 3. Manual Price Fetch (Optional)

To run a one-time price fetch without waiting for cron:

```bash
npm run fetch-prices
```

## 📅 Scheduling

The system runs automatically **once per day at 9:00 AM**.

### Customize Schedule

Edit `backend/fetch-asset-prices.js`:

```javascript
// Current: Once per day at 9:00 AM
cron.schedule('0 9 * * *', ...)

// Twice per day (9 AM and 3 PM)
cron.schedule('0 9,15 * * *', ...)

// Every 6 hours
cron.schedule('0 */6 * * *', ...)

// Every hour (be mindful of API limits)
cron.schedule('0 * * * *', ...)
```

### Disable Initial Fetch on Startup

If you don't want the script to run immediately on server startup:

```javascript
// In startScheduledPriceFetching() function
// Comment out these lines:
// console.log('\n▶️  Running initial price fetch...')
// fetchAndUpdateAssetPrices()
```

## 🔌 API Endpoints

### Real-time Endpoints (JSON Cache)

#### Get All Current Prices
```bash
GET /api/prices
```

**Response:**
```json
{
  "success": true,
  "data": [...],
  "lastUpdate": "2025-10-08T05:19:05.421Z",
  "count": 229
}
```

#### Get Single Symbol
```bash
GET /api/prices/AAPL
```

#### Get Market Movers
```bash
GET /api/prices/market/movers
```

---

### Database Endpoints (Historical Data)

#### Get Latest Prices from Database
```bash
GET /api/db/prices/latest
```

**Response:**
```json
{
  "success": true,
  "count": 229,
  "data": [
    {
      "symbol": "AAPL",
      "company": "Apple Inc.",
      "current_price": 256.48,
      "change": -0.21,
      "percent_change": -0.0818,
      "last_updated": "2025-10-08T05:08:27.739Z"
    }
  ]
}
```

#### Get Price History for Symbol
```bash
GET /api/db/prices/history/AAPL?limit=30
```

**Parameters:**
- `limit`: Number of historical records (default: 30)

**Response:**
```json
{
  "success": true,
  "symbol": "AAPL",
  "count": 30,
  "data": [
    {
      "id": 1,
      "symbol": "AAPL",
      "company": "Apple Inc.",
      "current_price": 256.48,
      "change": -0.21,
      "percent_change": -0.0818,
      "timestamp": "2025-10-08T05:08:27.739Z"
    }
  ]
}
```

#### Get Price Statistics
```bash
GET /api/db/prices/stats/AAPL?days=30
```

**Parameters:**
- `days`: Number of days to analyze (default: 30)

**Response:**
```json
{
  "success": true,
  "symbol": "AAPL",
  "period": "30 days",
  "data": {
    "symbol": "AAPL",
    "data_points": 30,
    "avg_price": 255.23,
    "min_price": 248.10,
    "max_price": 263.45,
    "avg_daily_change": 0.52,
    "first_record": "2025-09-08T09:00:00.000Z",
    "last_record": "2025-10-08T09:00:00.000Z"
  }
}
```

#### Get Database Statistics
```bash
GET /api/db/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalRecords": 6870,
    "uniqueSymbols": 229,
    "latestSnapshot": "2025-10-08T09:00:00.000Z",
    "oldestSnapshot": "2025-09-08T09:00:00.000Z",
    "databaseSizeMB": "12.45",
    "databasePath": "/path/to/backend/data/price_history.db"
  }
}
```

## 💡 Use Cases

### 1. Display Current Prices (Fast)
Use the JSON cache endpoints for real-time display:
```javascript
const response = await fetch('/api/prices')
const { data } = await response.json()
```

### 2. Show Price Trends
Use database endpoints for historical analysis:
```javascript
const response = await fetch('/api/db/prices/history/AAPL?limit=7')
const { data } = await response.json()
// Display 7-day price chart
```

### 3. Calculate Performance Metrics
Use statistics endpoint:
```javascript
const response = await fetch('/api/db/prices/stats/AAPL?days=30')
const { data } = await response.json()
// Show 30-day average, min, max, volatility
```

### 4. Monitor Database Growth
```javascript
const response = await fetch('/api/db/stats')
const { data } = await response.json()
console.log(`Total records: ${data.totalRecords}`)
console.log(`Database size: ${data.databaseSizeMB} MB`)
```

## 🧹 Database Maintenance

### View Database Statistics
```bash
curl http://localhost:5001/api/db/stats | jq
```

### Cleanup Old Records (Optional)

Add to your cron jobs or run manually. Edit `backend/database/db.js`:

```javascript
import { cleanupOldRecords } from './database/db.js'

// Keep only last 365 days
cleanupOldRecords(365)
```

### Backup Database

```bash
# Manual backup
cp backend/data/price_history.db backend/data/price_history_backup_$(date +%Y%m%d).db

# Automated daily backup (add to crontab)
0 3 * * * cp /path/to/backend/data/price_history.db /backups/price_history_$(date +\%Y\%m\%d).db
```

## 📊 Storage Growth Estimates

With **229 symbols** fetched **once per day**:

| Duration | Records | Database Size (approx) |
|----------|---------|------------------------|
| 1 week   | 1,603   | ~2 MB                  |
| 1 month  | 6,870   | ~8 MB                  |
| 3 months | 20,610  | ~24 MB                 |
| 1 year   | 83,585  | ~95 MB                 |
| 5 years  | 417,925 | ~475 MB                |

**Storage is cheap and manageable!** 🎉

## 🔍 Querying the Database Directly

You can use SQLite CLI to query the database:

```bash
# Open database
sqlite3 backend/data/price_history.db

# Example queries
.schema                          # View schema
SELECT COUNT(*) FROM price_history;  # Total records
SELECT DISTINCT symbol FROM price_history;  # All symbols
SELECT * FROM price_history WHERE symbol = 'AAPL' ORDER BY timestamp DESC LIMIT 10;
```

## 🚨 Troubleshooting

### Problem: Database file not found
**Solution:** The database is auto-created on first run. Make sure the `backend/data/` directory exists and is writable.

### Problem: "Database is locked"
**Solution:** Better-sqlite3 uses WAL mode for better concurrency. If issues persist, ensure no other process is accessing the database.

### Problem: Cron job not running
**Solution:**
1. Check server logs for errors
2. Verify timezone settings (cron uses server time)
3. Test manually: `npm run fetch-prices`

### Problem: Too much disk space used
**Solution:** Run cleanup function to remove old records:
```javascript
cleanupOldRecords(90)  // Keep only last 90 days
```

## 📈 Performance Tips

1. **Indexes:** Already created for `symbol`, `timestamp`, and combination lookups
2. **WAL Mode:** Enabled for better concurrent reads
3. **Batch Inserts:** Using transactions for ~100x faster writes
4. **Separate Tables:** `latest_prices` for fast current price lookups

## 🎯 Next Steps

### Potential Enhancements

1. **Real-time Updates:**
   - Add WebSocket support for live price streaming
   - Update frontend charts in real-time

2. **Advanced Analytics:**
   - Calculate moving averages (SMA, EMA)
   - Compute volatility metrics
   - Detect price patterns

3. **Alerts:**
   - Price threshold alerts
   - Unusual volume detection
   - Percentage change notifications

4. **Data Export:**
   - Export historical data to CSV
   - Generate Excel reports
   - Create PDF summaries

5. **Multiple Databases:**
   - Separate DB for each year
   - Archive old data to cloud storage
   - Implement data partitioning

## ✅ Summary

You now have:
- ✅ **Automated daily price fetching** (9:00 AM)
- ✅ **JSON cache** for fast current prices
- ✅ **SQLite database** for historical data
- ✅ **API endpoints** for both real-time and historical queries
- ✅ **Database statistics** for monitoring
- ✅ **Production-ready** with proper error handling

**The system runs automatically every day and stores all price data for long-term analysis!** 🚀

---

## 📞 Support

For issues or questions:
1. Check server logs for errors
2. Verify database file permissions
3. Test API endpoints with curl or Postman
4. Review this documentation

**Happy investing! 💰**
