#!/usr/bin/env node

/**
 * Affect.fund Backend - Simplified Script Runner
 *
 * This is a lightweight script that handles price fetching without an Express server.
 * The frontend reads directly from static JSON files, so no API endpoints are needed.
 *
 * Usage:
 *   npm start              - Run price fetch once
 *   npm run fetch-prices   - Manual price fetch
 */

import dotenv from 'dotenv'
import { testFinnhubConnection } from './services/finnhubService.js'
import { fetchAndUpdateAssetPrices } from './fetch-asset-prices.js'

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

  // Run price fetch
  console.log('\n💡 Starting price fetch...')
  await fetchAndUpdateAssetPrices()

  console.log('\n✅ Backend process complete')
  console.log('='.repeat(70) + '\n')

  process.exit(0)
}

// Run the script
main().catch((error) => {
  console.error('\n❌ Fatal error:', error.message)
  console.error(error.stack)
  process.exit(1)
})
