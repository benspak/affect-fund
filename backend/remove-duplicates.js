import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const ASSETS_FILE_PATH = path.join(__dirname, '../frontend/public/Assets_with_prices.json')

/**
 * Remove duplicate symbols, keeping the one with the most recent price data
 */
function removeDuplicates() {
  try {
    console.log('📖 Reading Assets_with_prices.json...')

    // Read the assets file
    const assetsData = JSON.parse(fs.readFileSync(ASSETS_FILE_PATH, 'utf-8'))

    console.log(`\n📊 Found ${assetsData.length} total assets`)

    // Track symbols and find duplicates
    const symbolMap = new Map()
    const duplicates = []

    for (const asset of assetsData) {
      if (symbolMap.has(asset.symbol)) {
        duplicates.push(asset.symbol)
        const existing = symbolMap.get(asset.symbol)

        // Keep the one with the most recent lastUpdated timestamp
        if (asset.priceDetails?.lastUpdated && existing.priceDetails?.lastUpdated) {
          const assetDate = new Date(asset.priceDetails.lastUpdated)
          const existingDate = new Date(existing.priceDetails.lastUpdated)

          if (assetDate > existingDate) {
            console.log(`   Found duplicate: ${asset.symbol} - keeping newer entry (${asset.company})`)
            symbolMap.set(asset.symbol, asset)
          } else {
            console.log(`   Found duplicate: ${asset.symbol} - keeping existing entry (${existing.company})`)
          }
        } else {
          // If one has price data and the other doesn't, keep the one with price data
          if (asset.priceDetails && !existing.priceDetails) {
            console.log(`   Found duplicate: ${asset.symbol} - keeping entry with price data (${asset.company})`)
            symbolMap.set(asset.symbol, asset)
          } else {
            console.log(`   Found duplicate: ${asset.symbol} - keeping first entry (${existing.company})`)
          }
        }
      } else {
        symbolMap.set(asset.symbol, asset)
      }
    }

    // Convert map back to array
    const uniqueAssets = Array.from(symbolMap.values())

    console.log(`\n✅ Removed ${assetsData.length - uniqueAssets.length} duplicate entries`)
    console.log(`📊 Final asset count: ${uniqueAssets.length}`)

    // Save updated data
    console.log(`\n💾 Saving updated data to ${ASSETS_FILE_PATH}...`)
    fs.writeFileSync(
      ASSETS_FILE_PATH,
      JSON.stringify(uniqueAssets, null, 2),
      'utf-8'
    )

    console.log('\n' + '='.repeat(60))
    console.log('✅ COMPLETE')
    console.log('='.repeat(60))
    console.log(`Original assets: ${assetsData.length}`)
    console.log(`Unique assets: ${uniqueAssets.length}`)
    console.log(`Duplicates removed: ${assetsData.length - uniqueAssets.length}`)
    console.log(`Updated file: ${ASSETS_FILE_PATH}`)
    console.log('='.repeat(60))

  } catch (error) {
    console.error('❌ Error:', error.message)
    console.error(error.stack)
    process.exit(1)
  }
}

// Run the script
removeDuplicates()
