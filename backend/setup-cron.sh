#!/bin/bash

# Setup cron job for daily stock analysis
# This script sets up a cron job to run at 5pm EST (10pm UTC) daily

echo "🕐 Setting up daily cron job for stock analysis..."
echo "📅 Schedule: Daily at 5:00 PM EST (10:00 PM UTC)"
echo ""

# Get the current working directory (where the script is located)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Path to the daily script
DAILY_SCRIPT="$SCRIPT_DIR/run-daily.js"

# Check if the daily script exists
if [ ! -f "$DAILY_SCRIPT" ]; then
    echo "❌ Error: run-daily.js not found at $DAILY_SCRIPT"
    exit 1
fi

# Create the cron job entry
# 5pm EST = 10pm UTC (EST is UTC-5, EDT is UTC-4, but we'll use EST for consistency)
# Format: minute hour day month weekday command
CRON_ENTRY="0 22 * * * cd $SCRIPT_DIR && /usr/bin/node run-daily.js >> daily-analysis.log 2>&1"

echo "📝 Cron job entry:"
echo "$CRON_ENTRY"
echo ""

# Create a temporary cron file
TEMP_CRON="/tmp/affect_fund_cron"

# Get current crontab and add our entry
(crontab -l 2>/dev/null; echo "$CRON_ENTRY") | sort -u > "$TEMP_CRON"

# Install the new crontab
crontab "$TEMP_CRON"

# Clean up
rm "$TEMP_CRON"

echo "✅ Cron job installed successfully!"
echo ""
echo "🔍 To verify the cron job was added:"
echo "   crontab -l"
echo ""
echo "📋 To view cron logs:"
echo "   tail -f $SCRIPT_DIR/daily-analysis.log"
echo ""
echo "🗑️  To remove the cron job:"
echo "   crontab -e"
echo "   (then delete the line containing 'run-daily.js')"
echo ""
echo "⚠️  Note: Make sure Node.js is available at /usr/bin/node"
echo "   If Node.js is in a different location, update the cron entry accordingly"
