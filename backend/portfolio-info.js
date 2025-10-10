import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORTFOLIO_PRICES_AT_START_PATH = path.join(__dirname, '../frontend/public/portfolio_prices_at_start.json')
const PORTFOLIO_CURRENT_PRICES_PATH = path.join(__dirname, '../frontend/public/portfolio_current_prices.json')

/**
 * Display portfolio information and statistics
 */
function displayPortfolioInfo() {
  try {
    console.log('\n' + '='.repeat(70))
    console.log('📊 PORTFOLIO INFORMATION')
    console.log('='.repeat(70))

    // Read portfolio data
    const inceptionData = JSON.parse(fs.readFileSync(PORTFOLIO_PRICES_AT_START_PATH, 'utf-8'))
    const currentData = JSON.parse(fs.readFileSync(PORTFOLIO_CURRENT_PRICES_PATH, 'utf-8'))

    console.log(`\n📁 Portfolio Files:`)
    console.log(`   Inception: ${PORTFOLIO_PRICES_AT_START_PATH}`)
    console.log(`   Current:   ${PORTFOLIO_CURRENT_PRICES_PATH}`)

    console.log(`\n📈 Portfolio Holdings: ${inceptionData.length}`)

    // Calculate statistics from current data
    const withPrices = currentData.filter(a => a.priceDetails !== null)
    const withoutPrices = currentData.filter(a => a.priceDetails === null)

    console.log(`\n💰 Price Data Status:`)
    console.log(`   ✓ With current prices: ${withPrices.length}`)
    console.log(`   ✗ Missing prices: ${withoutPrices.length}`)

    if (withoutPrices.length > 0) {
      console.log(`\n⚠️  Holdings Missing Price Data:`)
      withoutPrices.forEach(asset => {
        console.log(`   - ${asset.symbol} (${asset.company})`)
      })
    }

    // Calculate performance metrics
    let totalInceptionValue = 0
    let totalCurrentValue = 0
    let gainers = 0
    let losers = 0

    withPrices.forEach(currentAsset => {
      const inceptionAsset = inceptionData.find(a => a.symbol === currentAsset.symbol)
      if (inceptionAsset && inceptionAsset.priceDetails) {
        const inceptionPrice = inceptionAsset.priceDetails.currentPrice
        const currentPrice = currentAsset.priceDetails.currentPrice

        totalInceptionValue += inceptionPrice
        totalCurrentValue += currentPrice

        if (currentPrice > inceptionPrice) gainers++
        else if (currentPrice < inceptionPrice) losers++
      }
    })

    const overallChangePercent = ((totalCurrentValue - totalInceptionValue) / totalInceptionValue) * 100

    console.log(`\n📊 Performance Metrics:`)
    console.log(`   Inception Total: $${totalInceptionValue.toFixed(2)}`)
    console.log(`   Current Total: $${totalCurrentValue.toFixed(2)}`)
    console.log(`   Change: ${overallChangePercent >= 0 ? '+' : ''}${overallChangePercent.toFixed(2)}%`)
    console.log(`   Gainers: ${gainers} | Losers: ${losers}`)

    // Get last update time
    const lastUpdated = withPrices[0]?.priceDetails?.lastUpdated
    if (lastUpdated) {
      const updateDate = new Date(lastUpdated)
      const now = new Date()
      const hoursSinceUpdate = Math.floor((now - updateDate) / (1000 * 60 * 60))

      console.log(`\n⏰ Last Price Update:`)
      console.log(`   ${updateDate.toLocaleString()}`)
      console.log(`   (${hoursSinceUpdate} hours ago)`)

      if (hoursSinceUpdate > 24) {
        console.log(`   ⚠️  Prices are over 24 hours old - consider running an update`)
      }
    }

    // List all holdings by category
    console.log(`\n📋 Portfolio Holdings:`)
    console.log(`\n   Symbol  | Current Price | Company`)
    console.log(`   ` + '-'.repeat(60))

    currentData.forEach(asset => {
      const price = asset.priceDetails ? `$${asset.priceDetails.currentPrice.toFixed(2)}` : 'N/A'
      const symbol = asset.symbol.padEnd(7)
      const priceStr = price.padEnd(13)
      console.log(`   ${symbol} | ${priceStr} | ${asset.company}`)
    })

    console.log('\n' + '='.repeat(70))
    console.log(`✅ Portfolio info displayed successfully`)
    console.log('='.repeat(70) + '\n')

  } catch (error) {
    console.error('\n❌ ERROR:', error.message)
    console.error(error.stack)
    process.exit(1)
  }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  displayPortfolioInfo()
}

export { displayPortfolioInfo }
