# Daily Stock Analysis Automation

This document describes the automated daily stock analysis system that combines price fetching and performance analysis.

## Overview

The daily analysis system runs automatically every day at 5:00 PM EST (10:00 PM UTC) to:
1. Fetch current stock prices for all tracked assets
2. Analyze performance metrics and identify top performers
3. Generate comprehensive reports and data files

## Files

### Core Scripts
- `run-daily.js` - Main daily analysis script that orchestrates the entire process
- `fetch-asset-prices.js` - Fetches current stock prices from Finnhub API
- `analyze-stock-performance.js` - Analyzes performance and identifies top performers

### Setup Scripts
- `setup-cron.sh` - Automated cron job setup script
- `README-daily-analysis.md` - This documentation file

## Quick Setup

### 1. Install the Cron Job
```bash
cd backend
./setup-cron.sh
```

### 2. Verify Installation
```bash
crontab -l
```

### 3. Test the Script Manually
```bash
npm run daily
```

## Manual Execution

You can run the daily analysis manually at any time:

```bash
# Using npm script
npm run daily

# Or directly with node
node run-daily.js
```

## Output Files

The daily analysis generates several output files in the `data/` directory:

### Price Data
- `current_asset_prices.json` - Current prices for all tracked assets
- `portfolio_current_prices.json` - Current prices for portfolio assets

### Performance Analysis
- `top_50_percent_asset_performers.json` - Top 50% performing assets
- `top_50_percent_portfolio_performers.json` - Top 50% performing portfolio assets
- `top_performers.json` - Combined top performers from both datasets

### Logs
- `daily-analysis.log` - Detailed execution logs with timestamps

## Cron Schedule

The cron job runs daily at:
- **5:00 PM EST** (Eastern Standard Time)
- **10:00 PM UTC** (Coordinated Universal Time)

**Note:** EST is UTC-5. If you need EDT (Eastern Daylight Time, UTC-4), adjust the cron schedule accordingly.

## Monitoring

### View Recent Logs
```bash
tail -f backend/daily-analysis.log
```

### Check Cron Job Status
```bash
# List all cron jobs
crontab -l

# Check cron service status (system dependent)
sudo systemctl status cron    # Ubuntu/Debian
sudo service cron status      # Older systems
```

### Verify Last Execution
```bash
# Check file modification times
ls -la backend/data/current_*.json
ls -la backend/data/top_*.json
```

## Troubleshooting

### Common Issues

1. **Node.js Path Issues**
   ```bash
   # Find Node.js location
   which node

   # Update cron entry if needed
   crontab -e
   ```

2. **Permission Issues**
   ```bash
   # Make scripts executable
   chmod +x backend/run-daily.js
   chmod +x backend/setup-cron.sh
   ```

3. **Environment Variables**
   - Ensure `.env` file exists in the backend directory
   - Verify FINNHUB_API_KEY is set correctly

4. **API Rate Limits**
   - The script includes delays to respect Finnhub API limits
   - If you hit rate limits, the script will log errors and continue

### Manual Cron Job Management

```bash
# Edit cron jobs
crontab -e

# Remove specific cron job
crontab -l | grep -v "run-daily.js" | crontab -

# View cron logs (system dependent)
grep CRON /var/log/syslog
```

## API Considerations

### Finnhub API Limits
- Free tier: 60 calls per minute
- The script includes 1.1-second delays between requests
- For large datasets, consider upgrading to a paid plan

### Error Handling
- Failed API calls are logged but don't stop the entire process
- Missing price data is handled gracefully
- All errors are logged to `daily-analysis.log`

## Performance

### Execution Time
- Typical execution time: 5-15 minutes (depending on number of assets)
- Progress is logged with timestamps
- Memory usage is monitored and logged

### Resource Usage
- Minimal memory footprint
- Network usage limited to API calls
- Disk usage for data files and logs

## Security

### File Permissions
```bash
# Ensure proper permissions
chmod 644 backend/data/*.json
chmod 644 backend/daily-analysis.log
```

### Environment Variables
- Keep `.env` file secure and never commit to version control
- Rotate API keys regularly
- Use environment-specific configurations for production

## Maintenance

### Regular Tasks
1. Monitor log files for errors
2. Check API key validity
3. Verify data file integrity
4. Update asset lists as needed

### Log Rotation
```bash
# Optional: Set up log rotation
sudo nano /etc/logrotate.d/affect-fund
```

Example logrotate configuration:
```
/path/to/backend/daily-analysis.log {
    daily
    missingok
    rotate 30
    compress
    notifempty
    create 644 $(whoami) $(whoami)
}
```

## Support

For issues or questions:
1. Check the log files first
2. Verify environment setup
3. Test manual execution
4. Review API documentation

## Version History

- v1.0.0 - Initial implementation with basic daily analysis
- v1.1.0 - Added comprehensive logging and error handling
- v1.2.0 - Added cron setup automation and documentation
