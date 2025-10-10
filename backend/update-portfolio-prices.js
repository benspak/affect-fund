import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getStockQuote } from './services/finnhubService.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORTFOLIO_PRICES_AT_START_PATH = path.join(__dirname, '../frontend/public/portfolio_prices_at_start.json')
const PORTFOLIO_CURRENT_PRICES_PATH = path.join(__dirname, '../frontend/public/portfolio_current_prices.json')
const DELAY_BETWEEN_REQUESTS = 1100 // 1.1 seconds to stay under 60 requests/minute

/**
 * Update portfolio asset prices
 */
async function updatePortfolioPrices() {
  try {
    const startTime = Date.now()

    console.log('\n' + '='.repeat(70))
    console.log('🚀 UPDATING PORTFOLIO ASSET PRICES')
    console.log('='.repeat(70))
    console.log(`⏰ Started at: ${new Date().toLocaleString()}`)

    console.log(`\n📖 Reading portfolio assets from: ${PORTFOLIO_PRICES_AT_START_PATH}`)

    // Read the portfolio prices file
    const portfolioData = JSON.parse(fs.readFileSync(PORTFOLIO_PRICES_AT_START_PATH, 'utf-8'))

    console.log(`\n📊 Found ${portfolioData.length} portfolio holdings to update`)
    console.log(`⏳ Estimated time: ~${Math.ceil(portfolioData.length * DELAY_BETWEEN_REQUESTS / 1000 / 60)} minutes\n`)

    const updatedAssets = []
    let successCount = 0
    let failCount = 0

    // Process each portfolio asset
    for (let i = 0; i < portfolioData.length; i++) {
      const asset = portfolioData[i]
      const { company, symbol, notes } = asset

      console.log(`[${i + 1}/${portfolioData.length}] Processing ${symbol} (${company})...`)

      // Add delay between requests to respect rate limits (skip first iteration)
      if (i > 0) {
        await new Promise(resolve => setTimeout(resolve, DELAY_BETWEEN_REQUESTS))
      }

      // Fetch price details
      const priceDetails = await getStockQuote(symbol)

      if (priceDetails) {
        // Create updated asset object with price details
        updatedAssets.push({
          company,
          symbol,
          notes,
          priceDetails: {
            currentPrice: priceDetails.currentPrice,
            change: priceDetails.change,
            percentChange: priceDetails.percentChange,
            highPrice: priceDetails.highPrice,
            lowPrice: priceDetails.lowPrice,
            openPrice: priceDetails.openPrice,
            previousClose: priceDetails.previousClose,
            lastUpdated: new Date().toISOString()
          }
        })

        successCount++
        console.log(`   ✓ $${priceDetails.currentPrice?.toFixed(2) || 'N/A'} (${priceDetails.percentChange >= 0 ? '+' : ''}${priceDetails.percentChange?.toFixed(2) || 'N/A'}%)`)
      } else {
        // Keep asset but without price details
        updatedAssets.push({
          company,
          symbol,
          notes,
          priceDetails: null
        })

        failCount++
        console.log(`   ✗ Failed to fetch price data`)
      }
    }

    // Save to JSON file
    console.log(`\n💾 Saving updated prices to: ${PORTFOLIO_CURRENT_PRICES_PATH}...`)
    fs.writeFileSync(
      PORTFOLIO_CURRENT_PRICES_PATH,
      JSON.stringify(updatedAssets, null, 2),
      'utf-8'
    )
    console.log('✅ Portfolio prices file updated successfully')

    // Calculate execution time
    const executionTime = ((Date.now() - startTime) / 1000 / 60).toFixed(2)

    console.log('\n' + '='.repeat(70))
    console.log('✅ PORTFOLIO PRICE UPDATE COMPLETE')
    console.log('='.repeat(70))
    console.log(`⏱️  Total execution time: ${executionTime} minutes`)
    console.log(`\n📊 STATISTICS:`)
    console.log(`   Total holdings processed: ${portfolioData.length}`)
    console.log(`   ✓ Successfully fetched: ${successCount} (${(successCount / portfolioData.length * 100).toFixed(1)}%)`)
    console.log(`   ✗ Failed to fetch: ${failCount} (${(failCount / portfolioData.length * 100).toFixed(1)}%)`)
    console.log(`\n📁 Output file: ${PORTFOLIO_CURRENT_PRICES_PATH}`)
    console.log('='.repeat(70))
    console.log(`⏰ Completed at: ${new Date().toLocaleString()}`)
    console.log('='.repeat(70) + '\n')

    return {
      total: portfolioData.length,
      success: successCount,
      failed: failCount
    }

  } catch (error) {
    console.error('\n❌ ERROR:', error.message)
    console.error(error.stack)
    throw error
  }
}

// If run directly (not imported), execute
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('🔧 Running portfolio price update')
  updatePortfolioPrices()
    .then(() => {
      console.log('\n✅ Portfolio price update completed successfully')
      process.exit(0)
    })
    .catch((error) => {
      console.error('\n❌ Portfolio price update failed:', error)
      process.exit(1)
    })
}

export { updatePortfolioPrices }
