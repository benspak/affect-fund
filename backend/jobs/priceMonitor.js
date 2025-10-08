import cron from 'node-cron'
import { getUniqueSymbols } from '../utils/csvParser.js'
import { getMultipleStockQuotes } from '../services/finnhubService.js'

// In-memory storage for latest prices (can be replaced with database)
let latestPrices = []
let lastUpdateTime = null
let isRunning = false

/**
 * Fetch and update prices for all symbols
 */
export async function updatePrices() {
  if (isRunning) {
    console.log('⚠️  Price update already in progress, skipping...')
    return
  }

  try {
    isRunning = true
    console.log('\n🔄 Starting price update...')
    console.log(`⏰ Time: ${new Date().toLocaleString()}`)

    // Get symbols from CSV
    const symbols = await getUniqueSymbols()
    console.log(`📋 Found ${symbols.length} symbols to monitor`)

    // Fetch quotes (with 1 second delay between requests for free tier)
    const quotes = await getMultipleStockQuotes(symbols, 1000)

    // Update in-memory storage
    latestPrices = quotes
    lastUpdateTime = new Date()

    console.log(`✅ Price update completed at ${lastUpdateTime.toLocaleString()}`)
    console.log(`📊 Successfully updated ${quotes.length}/${symbols.length} prices\n`)

  } catch (error) {
    console.error('❌ Error updating prices:', error)
  } finally {
    isRunning = false
  }
}

/**
 * Get the latest prices from memory
 * @returns {Object} Object containing prices and metadata
 */
export function getLatestPrices() {
  return {
    prices: latestPrices,
    lastUpdate: lastUpdateTime,
    count: latestPrices.length
  }
}

/**
 * Start the price monitoring cron job
 * Runs once per day at 9:00 AM
 */
export function startPriceMonitoring() {
  console.log('🚀 Starting price monitoring service...')

  // Run immediately on startup
  updatePrices()

  // Schedule to run once per day at 9:00 AM
  // Cron pattern: '0 9 * * *' = every day at 9:00 AM
  const job = cron.schedule('0 9 * * *', () => {
    console.log('\n⏰ Cron job triggered: Running scheduled price update')
    updatePrices()
  })

  console.log('✅ Price monitoring cron job scheduled (runs once per day at 9:00 AM)')

  return job
}

/**
 * Get a specific price by symbol
 * @param {string} symbol - Stock ticker symbol
 * @returns {Object|null} Price data for the symbol
 */
export function getPriceBySymbol(symbol) {
  return latestPrices.find(price => price.symbol === symbol) || null
}
