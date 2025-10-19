# Manual Cron Job Setup

Since the automated setup script encountered permission issues, please follow these manual steps to set up the daily cron job.

## Step 1: Open Crontab Editor
```bash
crontab -e
```

## Step 2: Add the Cron Job Entry
Add this line to your crontab:

```bash
0 22 * * * cd /Users/benjaminspak/Desktop/repos/affect.fund/backend && /Users/benjaminspak/Library/Application\ Support/Herd/config/nvm/versions/node/v22.20.0/bin/node run-daily.js >> daily-analysis.log 2>&1
```

## Step 3: Save and Exit
- If using `vi`: Press `Esc`, then type `:wq` and press `Enter`
- If using `nano`: Press `Ctrl+X`, then `Y`, then `Enter`

## Step 4: Verify the Cron Job
```bash
crontab -l
```

You should see the cron job entry listed.

## Schedule Details
- **Time**: Daily at 5:00 PM EST (10:00 PM UTC)
- **Cron Format**: `0 22 * * *`
- **Working Directory**: `/Users/benjaminspak/Desktop/repos/affect.fund/backend`
- **Node.js Path**: `/Users/benjaminspak/Library/Application Support/Herd/config/nvm/versions/node/v22.20.0/bin/node`

## Monitoring
- **View logs**: `tail -f /Users/benjaminspak/Desktop/repos/affect.fund/backend/daily-analysis.log`
- **Check cron service**: `sudo systemctl status cron` (Linux) or check Activity Monitor (macOS)

## Troubleshooting
If the cron job doesn't run:
1. Check if cron service is running
2. Verify the Node.js path is correct
3. Check file permissions
4. Review the log file for errors

## Alternative: Using LaunchAgent (macOS)
If cron doesn't work, you can use macOS LaunchAgent instead:

1. Create `~/Library/LaunchAgents/com.affectfund.daily.plist`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.affectfund.daily</string>
    <key>ProgramArguments</key>
    <array>
        <string>/Users/benjaminspak/Library/Application Support/Herd/config/nvm/versions/node/v22.20.0/bin/node</string>
        <string>run-daily.js</string>
    </array>
    <key>WorkingDirectory</key>
    <string>/Users/benjaminspak/Desktop/repos/affect.fund/backend</string>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Hour</key>
        <integer>22</integer>
        <key>Minute</key>
        <integer>0</integer>
    </dict>
    <key>StandardOutPath</key>
    <string>/Users/benjaminspak/Desktop/repos/affect.fund/backend/daily-analysis.log</string>
    <key>StandardErrorPath</key>
    <string>/Users/benjaminspak/Desktop/repos/affect.fund/backend/daily-analysis.log</string>
</dict>
</plist>
```

2. Load the LaunchAgent:
```bash
launchctl load ~/Library/LaunchAgents/com.affectfund.daily.plist
```

3. Check status:
```bash
launchctl list | grep com.affectfund.daily
```
