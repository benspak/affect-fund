# Stock Performance Analysis Script

## Overview

The `analyze-stock-performance.js` script is a reusable tool for analyzing stock performance by comparing price data between two time periods and identifying the top 50% performers.

## Features

- **Automated Performance Calculation**: Compares start and current prices to calculate percentage changes
- **Top 50% Identification**: Automatically identifies and ranks the best performing stocks
- **Dual Dataset Analysis**: Supports both asset and portfolio datasets
- **Comprehensive Reporting**: Provides detailed statistics and top performer summaries
- **JSON Output**: Generates structured JSON files for further analysis

## Usage

### Basic Usage

```bash
cd backend
node analyze-stock-performance.js
```

### Programmatic Usage

```javascript
import StockPerformanceAnalyzer from './analyze-stock-performance.js';

const analyzer = new StockPerformanceAnalyzer();

// Analyze specific dataset
analyzer.analyzeDataset(
  'start_prices.json',
  'current_prices.json',
  'output_file.json'
);

// Or run complete analysis
analyzer.runAnalysis();
```

## Input Files

The script expects the following JSON file structure:

```json
[
  {
    "company": "Company Name",
    "symbol": "SYMBOL",
    "notes": "Investment notes",
    "priceDetails": {
      "currentPrice": 100.50,
      "change": 2.50,
      "percentChange": 2.54,
      "highPrice": 102.00,
      "lowPrice": 98.00,
      "openPrice": 99.00,
      "previousClose": 98.00,
      "lastUpdated": "2025-10-18T03:30:00.000Z"
    }
  }
]
```

## Output Files

### Generated Files

1. **`top_50_percent_asset_performers.json`** - Top 50% performers from asset dataset
2. **`top_50_percent_portfolio_performers.json`** - Top 50% performers from portfolio dataset
3. **`top_performers.json`** - Combined top performers from both datasets with duplicates removed

### Output Structure

#### Individual Dataset Files
```json
[
  {
    "symbol": "SYMBOL",
    "company": "Company Name",
    "notes": "Investment notes",
    "startPrice": 100.00,
    "currentPrice": 110.00,
    "priceChange": 10.00,
    "percentChange": 10.00,
    "startDate": "2025-10-08T13:48:45.199Z",
    "currentDate": "2025-10-18T02:38:06.363Z"
  }
]
```

#### Combined Top Performers File
```json
[
  {
    "symbol": "SYMBOL",
    "company": "Company Name",
    "notes": "Investment notes",
    "startPrice": 100.00,
    "currentPrice": 110.00,
    "priceChange": 10.00,
    "percentChange": 10.00,
    "startDate": "2025-10-08T13:48:45.199Z",
    "currentDate": "2025-10-18T02:38:06.363Z",
    "source": "asset|portfolio|both"
  }
]
```

**Note**: The combined file includes a `source` field indicating:
- `"asset"` - Only found in asset dataset
- `"portfolio"` - Only found in portfolio dataset
- `"both"` - Found in both datasets (includes portfolio data in `portfolioData` field)

## Recent Analysis Results

### Asset Performance (327 stocks analyzed)
- **Best Performer**: AVLNF (Avalanche Rare Earths) - 67.92%
- **Positive Performers**: 130 stocks (39.8%)
- **Average Performance**: -1.13%
- **Top 50% Cutoff**: 164 stocks

### Portfolio Performance (77 stocks analyzed)
- **Best Performer**: STEM (Stem, Inc.) - 124.48%
- **Positive Performers**: 23 stocks (29.9%)
- **Average Performance**: -5.62%
- **Top 50% Cutoff**: 39 stocks

### Combined Top Performers (184 unique stocks)
- **Best Performer**: STEM (Stem, Inc.) - 124.48%
- **Positive Performers**: 139 stocks (75.5%)
- **Average Performance**: 3.72%
- **Duplicates Removed**: 19 stocks found in both datasets
- **Asset-only**: 145 stocks
- **Portfolio-only**: 20 stocks
- **Both datasets**: 19 stocks

## Key Statistics

The script provides comprehensive statistics including:
- Total stocks analyzed
- Number of positive/negative performers
- Average performance across all stocks
- Best and worst performers
- Top 10 performers with percentage changes

## Customization

You can easily modify the script to:
- Change the performance threshold (currently top 50%)
- Add additional performance metrics
- Modify the output format
- Add filtering criteria
- Include more datasets

## Requirements

- Node.js with ES Modules support
- JSON data files in the `data/` directory
- Matching stock symbols between start and current datasets
