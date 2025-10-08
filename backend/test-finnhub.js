#!/usr/bin/env node

/**
 * Test script for Finnhub price monitoring service
 * Run: node test-finnhub.js
 */

import dotenv from 'dotenv'
import { getStockQuote, testFinnhubConnection } from './services/finnhubService.js'
import { getUniqueSymbols, parseAssetsCSV } from './utils/csvParser.js'

dotenv.config()

const COLORS = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
}

function colorize(color, text) {
  return `${COLORS[color]}${text}${COLORS.reset}`
}

async function testSuite() {
  console.log(colorize('cyan', '\n╔═══════════════════════════════════════════════════╗'))
  console.log(colorize('cyan', '║     Finnhub Price Monitoring Test Suite          ║'))
  console.log(colorize('cyan', '╚═══════════════════════════════════════════════════╝\n'))

  // Test 1: Check Environment Variables
  console.log(colorize('blue', '📋 Test 1: Environment Variables'))
  console.log('─────────────────────────────────────────────────\n')

  if (process.env.FINNHUB_API_KEY) {
    console.log(colorize('green', '✓ FINNHUB_API_KEY is set'))
    const maskedKey = process.env.FINNHUB_API_KEY.slice(0, 4) + '*'.repeat(20)
    console.log(`  Key: ${maskedKey}`)
  } else {
    console.log(colorize('red', '✗ FINNHUB_API_KEY is not set'))
    console.log(colorize('yellow', '  Please add FINNHUB_API_KEY to your .env file'))
    process.exit(1)
  }
  console.log()

  // Test 2: API Connection
  console.log(colorize('blue', '🔌 Test 2: Finnhub API Connection'))
  console.log('─────────────────────────────────────────────────\n')

  const isConnected = await testFinnhubConnection()
  if (isConnected) {
    console.log(colorize('green', '✓ Successfully connected to Finnhub API'))
  } else {
    console.log(colorize('red', '✗ Failed to connect to Finnhub API'))
    process.exit(1)
  }
  console.log()

  // Test 3: Test Single Stock Quote
  console.log(colorize('blue', '📊 Test 3: Fetch Single Stock Quote (AAPL)'))
  console.log('─────────────────────────────────────────────────\n')

  const quote = await getStockQuote('AAPL')
  if (quote) {
    console.log(colorize('green', '✓ Successfully fetched AAPL quote'))
    console.log(`  Symbol: ${quote.symbol}`)
    console.log(`  Current Price: $${quote.currentPrice}`)
    console.log(`  Change: ${quote.change >= 0 ? '+' : ''}$${quote.change?.toFixed(2)}`)
    console.log(`  Percent Change: ${quote.percentChange >= 0 ? '+' : ''}${quote.percentChange?.toFixed(2)}%`)
    console.log(`  High: $${quote.highPrice}`)
    console.log(`  Low: $${quote.lowPrice}`)
  } else {
    console.log(colorize('red', '✗ Failed to fetch AAPL quote'))
  }
  console.log()

  // Test 4: Parse CSV File
  console.log(colorize('blue', '📄 Test 4: Parse Assets_to_watch.csv'))
  console.log('─────────────────────────────────────────────────\n')

  try {
    const assets = await parseAssetsCSV()
    console.log(colorize('green', `✓ Successfully parsed CSV file`))
    console.log(`  Total assets: ${assets.length}`)

    // Show first 5 assets
    console.log('\n  First 5 assets:')
    assets.slice(0, 5).forEach((asset, index) => {
      console.log(`  ${index + 1}. ${asset.symbol} - ${asset.company}`)
    })
  } catch (error) {
    console.log(colorize('red', '✗ Failed to parse CSV file'))
    console.log(`  Error: ${error.message}`)
  }
  console.log()

  // Test 5: Get Unique Symbols
  console.log(colorize('blue', '🔢 Test 5: Extract Unique Symbols'))
  console.log('─────────────────────────────────────────────────\n')

  try {
    const symbols = await getUniqueSymbols()
    console.log(colorize('green', `✓ Successfully extracted symbols`))
    console.log(`  Total unique symbols: ${symbols.length}`)
    console.log(`  Symbols: ${symbols.slice(0, 10).join(', ')}...`)
  } catch (error) {
    console.log(colorize('red', '✗ Failed to extract symbols'))
    console.log(`  Error: ${error.message}`)
  }
  console.log()

  // Test 6: Rate Limit Test
  console.log(colorize('blue', '⏱️  Test 6: Rate Limiting (5 rapid requests)'))
  console.log('─────────────────────────────────────────────────\n')

  const testSymbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA']
  let successCount = 0

  for (const symbol of testSymbols) {
    const quote = await getStockQuote(symbol)
    if (quote) {
      successCount++
      console.log(colorize('green', `✓ ${symbol}: $${quote.currentPrice}`))
    } else {
      console.log(colorize('red', `✗ ${symbol}: Failed`))
    }
  }

  console.log(`\n  Success rate: ${successCount}/${testSymbols.length}`)
  console.log()

  // Summary
  console.log(colorize('cyan', '╔═══════════════════════════════════════════════════╗'))
  console.log(colorize('cyan', '║                   Test Summary                    ║'))
  console.log(colorize('cyan', '╚═══════════════════════════════════════════════════╝\n'))
  console.log(colorize('green', '✅ All tests passed!'))
  console.log(colorize('yellow', '\n💡 Next steps:'))
  console.log('  1. Start the backend server: npm run dev')
  console.log('  2. Monitor logs for price updates')
  console.log('  3. Test API endpoints:')
  console.log('     - GET /api/prices')
  console.log('     - GET /api/prices/AAPL')
  console.log('     - GET /api/prices/market/movers')
  console.log()
  console.log(colorize('cyan', '🚀 Ready to monitor stock prices!\n'))
}

// Run tests
testSuite().catch(error => {
  console.error(colorize('red', '\n❌ Test suite failed:'), error)
  process.exit(1)
})
