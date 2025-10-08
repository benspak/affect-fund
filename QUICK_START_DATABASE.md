# 🚀 Quick Start - Database Price System

## What Changed?

Your `fetch-asset-prices.js` script now:
- ✅ Runs automatically once per day at 9:00 AM
- ✅ Saves to JSON file (for fast caching)
- ✅ Saves to SQLite database (for long-term queries)

## Installation

```bash
cd backend
npm install
```

This installs the new `better-sqlite3` package.

## Start the Server

```bash
npm run dev
```

The system will:
1. Initialize the database (creates tables automatically)
2. Run an initial price fetch
3. Schedule daily updates at 9:00 AM

## Manual Price Fetch

To fetch prices immediately without waiting:

```bash
npm run fetch-prices
```

## Test the System

### 1. Check Database Stats
```bash
curl http://localhost:5001/api/db/stats
```

### 2. Get Latest Prices from Database
```bash
curl http://localhost:5001/api/db/prices/latest
```

### 3. Get Price History for a Symbol
```bash
curl http://localhost:5001/api/db/prices/history/AAPL?limit=10
```

### 4. Get Price Statistics
```bash
curl http://localhost:5001/api/db/prices/stats/AAPL?days=30
```

## File Locations

- **JSON Cache:** `frontend/public/Assets_with_prices.json`
- **Database:** `backend/data/price_history.db` (auto-created)

## Customize Schedule

Edit `backend/fetch-asset-prices.js`, line 156:

```javascript
// Current: Once per day at 9:00 AM
cron.schedule('0 9 * * *', ...)

// Options:
cron.schedule('0 9,15 * * *', ...)  // Twice per day (9 AM, 3 PM)
cron.schedule('0 */6 * * *', ...)   // Every 6 hours
cron.schedule('0 * * * *', ...)     // Every hour
```

## New API Endpoints

All database endpoints are prefixed with `/api/db/`:

| Endpoint | Description |
|----------|-------------|
| `GET /api/db/prices/latest` | Get all latest prices from DB |
| `GET /api/db/prices/history/:symbol?limit=30` | Get price history |
| `GET /api/db/prices/stats/:symbol?days=30` | Get statistics |
| `GET /api/db/stats` | Get database statistics |

## That's It!

Your price monitoring system now automatically:
- Fetches prices daily
- Saves to JSON for caching
- Saves to database for history
- Provides API endpoints for queries

See `DATABASE_PRICE_SYSTEM.md` for full documentation.

---

**Questions?** Check the logs or review the comprehensive documentation.
