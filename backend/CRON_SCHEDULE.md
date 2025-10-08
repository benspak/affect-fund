# 📅 Finnhub Price Update Schedule

## Current Configuration

**Frequency:** Once per day at 9:00 AM
**Cron Expression:** `0 9 * * *`
**API Calls:** ~200 per day ✅

## Why Daily Updates?

### API Efficiency
- **Free Tier Limit:** ~1,000 calls/day
- **Your Usage:** 200 calls/day (200 symbols × 1 update)
- **Headroom:** 80% under limit ✅

### Business Logic
- Most investors review portfolios once per day
- Pre-market data ready for morning review
- Reduces server load and API costs
- Still provides actionable insights

## Schedule Options

### Current: Once Daily (Recommended for Free Tier)
```javascript
'0 9 * * *'  // 9:00 AM every day
// Calls: 200/day ✅
```

### Twice Daily (Morning & Afternoon)
```javascript
'0 9,15 * * *'  // 9:00 AM and 3:00 PM
// Calls: 400/day ✅
```

### Every 6 Hours
```javascript
'0 */6 * * *'  // 12 AM, 6 AM, 12 PM, 6 PM
// Calls: 800/day ⚠️
```

### Every Hour (Requires Paid Plan)
```javascript
'0 * * * *'  // Every hour
// Calls: 4,800/day ❌ Exceeds free tier
```

## How to Change Schedule

Edit `backend/jobs/priceMonitor.js`:

```javascript
export function startPriceMonitoring() {
  // Change this line to your desired schedule
  const job = cron.schedule('0 9 * * *', () => {
    updatePrices()
  })
}
```

## Cron Expression Guide

```
 ┌────────── minute (0 - 59)
 │ ┌──────── hour (0 - 23)
 │ │ ┌────── day of month (1 - 31)
 │ │ │ ┌──── month (1 - 12)
 │ │ │ │ ┌── day of week (0 - 7) (Sunday = 0 or 7)
 │ │ │ │ │
 * * * * *
```

### Examples

| Expression | Description |
|------------|-------------|
| `0 9 * * *` | Every day at 9:00 AM |
| `0 9,15 * * *` | Every day at 9 AM and 3 PM |
| `0 */6 * * *` | Every 6 hours |
| `30 9 * * 1-5` | 9:30 AM on weekdays only |
| `0 0 * * *` | Midnight every day |
| `0 12 * * *` | Noon every day |

### Test Your Schedule
Use [crontab.guru](https://crontab.guru/) to validate cron expressions.

## Production Recommendations

### For Most Users (Free Tier)
- **Schedule:** Once daily at 9:00 AM
- **Cost:** Free
- **Sufficient for:** Portfolio monitoring, daily analysis

### For Active Traders (Paid Plan - $59.99/mo)
- **Schedule:** Every 15-30 minutes during market hours
- **Example:** `*/30 9-16 * * 1-5` (every 30 min, 9 AM - 4 PM, weekdays)
- **Cost:** $59.99/month
- **Sufficient for:** Day trading, real-time monitoring

### For Enterprises (Paid Plan)
- **Schedule:** Every 5 minutes during market hours
- **WebSocket:** Consider real-time WebSocket connection
- **Cost:** $59.99/month + potential custom plan
- **Sufficient for:** Professional trading platforms

## Manual Price Update

To manually trigger a price update outside the schedule:

```bash
# Via API (future enhancement)
curl -X POST http://localhost:5001/api/prices/update

# Via server restart
npm run dev
```

Note: Prices are fetched immediately when the server starts, regardless of schedule.

## Monitoring

### Check Last Update Time

```bash
curl http://localhost:5001/api/prices | jq '.lastUpdate'
```

### Check Cron Job Status

The server logs will show:
```
✅ Price monitoring cron job scheduled (runs once per day at 9:00 AM)
```

And when it runs:
```
⏰ Cron job triggered: Running scheduled price update
📊 Fetching quotes for 150+ symbols...
✅ Price update completed at [timestamp]
```

## Timezone Considerations

The cron job runs based on **server time zone**:

- **Development:** Your local time zone
- **Production (Render.com):** Typically UTC

### Adjust for UTC in Production

If your server runs on UTC and you want 9 AM Eastern Time:

```javascript
// Eastern Time = UTC-5 (or UTC-4 during DST)
// For 9 AM ET = 2 PM UTC (DST) or 1 PM UTC (Standard)
cron.schedule('0 14 * * *', ...)  // 9 AM ET during DST
```

## Need Help?

Refer to:
- [Node-cron Documentation](https://github.com/node-cron/node-cron)
- [Crontab Guru](https://crontab.guru/) - Cron expression tester
- `backend/FINNHUB_SETUP.md` - Full setup guide
