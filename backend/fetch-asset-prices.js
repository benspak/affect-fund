import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getStockQuote } from './services/finnhubService.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const ASSET_PRICES_AT_START_PATH = path.join(__dirname, '../frontend/public/asset_prices_at_start.json')
const CURRENT_PRICES_PATH = path.join(__dirname, '../frontend/public/current_asset_prices.json')
const PORTFOLIO_PRICES_AT_START_PATH = path.join(__dirname, '../frontend/public/portfolio_prices_at_start.json')
const PORTFOLIO_CURRENT_PRICES_PATH = path.join(__dirname, '../frontend/public/portfolio_current_prices.json')
const DELAY_BETWEEN_REQUESTS = 1100 // 1.1 seconds to stay under 60 requests/minute

let isRunning = false

/**
 * Process a single asset file and update prices
 */
async function processAssetFile(inputPath, outputPath, fileLabel, isFirstRun = true) {
  console.log(`\n📖 Reading ${fileLabel}...`)

  // Read the asset prices file
  const assetsData = JSON.parse(fs.readFileSync(inputPath, 'utf-8'))

  console.log(`\n📊 Found ${assetsData.length} assets to process`)
  console.log(`⏳ Estimated time: ~${Math.ceil(assetsData.length * DELAY_BETWEEN_REQUESTS / 1000 / 60)} minutes\n`)

  const updatedAssets = []
  let successCount = 0
  let failCount = 0

  // Process each asset
  for (let i = 0; i < assetsData.length; i++) {
    const asset = assetsData[i]
    const { company, symbol, notes } = asset

    console.log(`[${i + 1}/${assetsData.length}] Processing ${symbol} (${company})...`)

    // Add delay between requests to respect rate limits (skip on first iteration of first file)
    if (!isFirstRun || i > 0) {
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
  console.log(`\n💾 Saving to: ${outputPath}...`)
  fs.writeFileSync(
    outputPath,
    JSON.stringify(updatedAssets, null, 2),
    'utf-8'
  )
  console.log('✅ JSON file updated successfully')

  return {
    total: assetsData.length,
    success: successCount,
    failed: failCount,
    outputPath
  }
}

/**
 * Fetch price details for all assets and update JSON files
 */
async function fetchAndUpdateAssetPrices() {
  // Prevent concurrent runs
  if (isRunning) {
    console.log('⚠️  Price fetch already in progress, skipping...')
    return
  }

  try {
    isRunning = true
    const startTime = Date.now()

    console.log('\n' + '='.repeat(70))
    console.log('🚀 STARTING PRICE UPDATE FOR ALL ASSET FILES')
    console.log('='.repeat(70))
    console.log(`⏰ Started at: ${new Date().toLocaleString()}`)

    // Process main asset file
    console.log('\n' + '-'.repeat(70))
    console.log('📈 PROCESSING MAIN ASSETS')
    console.log('-'.repeat(70))
    const mainResults = await processAssetFile(
      ASSET_PRICES_AT_START_PATH,
      CURRENT_PRICES_PATH,
      'asset_prices_at_start.json',
      true
    )

    // Process portfolio file
    console.log('\n' + '-'.repeat(70))
    console.log('📈 PROCESSING PORTFOLIO ASSETS')
    console.log('-'.repeat(70))
    const portfolioResults = await processAssetFile(
      PORTFOLIO_PRICES_AT_START_PATH,
      PORTFOLIO_CURRENT_PRICES_PATH,
      'portfolio_prices_at_start.json',
      false
    )

    // Calculate execution time
    const executionTime = ((Date.now() - startTime) / 1000 / 60).toFixed(2)

    // Combined Summary
    const totalAssets = mainResults.total + portfolioResults.total
    const totalSuccess = mainResults.success + portfolioResults.success
    const totalFailed = mainResults.failed + portfolioResults.failed

    console.log('\n' + '='.repeat(70))
    console.log('✅ ALL PRICE UPDATES COMPLETE')
    console.log('='.repeat(70))
    console.log(`⏱️  Total execution time: ${executionTime} minutes`)
    console.log(`\n📊 OVERALL STATISTICS:`)
    console.log(`   Total assets processed: ${totalAssets}`)
    console.log(`   ✓ Successfully fetched: ${totalSuccess} (${(totalSuccess / totalAssets * 100).toFixed(1)}%)`)
    console.log(`   ✗ Failed to fetch: ${totalFailed} (${(totalFailed / totalAssets * 100).toFixed(1)}%)`)
    console.log(`\n📁 Main Assets:`)
    console.log(`   Assets: ${mainResults.total} | Success: ${mainResults.success} | Failed: ${mainResults.failed}`)
    console.log(`   File: ${mainResults.outputPath}`)
    console.log(`\n📁 Portfolio Assets:`)
    console.log(`   Assets: ${portfolioResults.total} | Success: ${portfolioResults.success} | Failed: ${portfolioResults.failed}`)
    console.log(`   File: ${portfolioResults.outputPath}`)
    console.log('\n' + '='.repeat(70))
    console.log(`⏰ Completed at: ${new Date().toLocaleString()}`)
    console.log('='.repeat(70) + '\n')

  } catch (error) {
    console.error('\n❌ ERROR:', error.message)
    console.error(error.stack)
  } finally {
    isRunning = false
  }
}

// If run directly (not imported), execute once
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('🔧 Running in manual mode (one-time execution)')
  fetchAndUpdateAssetPrices()
    .then(() => {
      console.log('\n✅ Manual price fetch completed')
      process.exit(0)
    })
    .catch((error) => {
      console.error('\n❌ Manual price fetch failed:', error)
      process.exit(1)
    })
}

export { fetchAndUpdateAssetPrices }
