#!/usr/bin/env node

/**
 * Affect.fund Backend - Connection Test
 *
 * This script tests the Finnhub API connection on startup.
 * The frontend reads directly from static JSON files, so no API endpoints are needed.
 *
 * Usage:
 *   npm start              - Test API connection
 *   npm run fetch-prices   - Manually fetch and update asset prices
 *   npm run server         - Start Express API server (for email submissions)
 */

import dotenv from 'dotenv'
import { testFinnhubConnection } from './services/finnhubService.js'

dotenv.config()

async function main() {
  console.log('\n' + '='.repeat(70))
  console.log('🚀 AFFECT.FUND BACKEND')
  console.log('='.repeat(70))
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`)
  console.log(`⏰ Started at: ${new Date().toLocaleString()}`)

  // Test Finnhub connection
  console.log('\n🔍 Testing Finnhub API connection...')
  const isConnected = await testFinnhubConnection()

  if (!isConnected) {
    console.error('❌ Finnhub API connection failed')
    console.error('   Please check your FINNHUB_API_KEY in .env file')
    process.exit(1)
  }

  console.log('✅ Finnhub API connection successful')
  console.log('\n💡 To fetch asset prices, run: npm run fetch-prices')

  console.log('\n✅ Backend ready')
  console.log('='.repeat(70) + '\n')

  process.exit(0)
}

// Run the script
main().catch((error) => {
  console.error('\n❌ Fatal error:', error.message)
  console.error(error.stack)
  process.exit(1)
})
