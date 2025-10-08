import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import csv from 'csv-parser'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/**
 * Parse the Assets_to_watch.csv file and extract unique symbols
 * @returns {Promise<Array<Object>>} Array of asset objects with symbol, company, and notes
 */
export async function parseAssetsCSV() {
  const csvPath = path.join(__dirname, '../../frontend/public/Assets_to_watch.csv')

  return new Promise((resolve, reject) => {
    const assets = []

    if (!fs.existsSync(csvPath)) {
      console.error(`❌ CSV file not found at: ${csvPath}`)
      reject(new Error('Assets_to_watch.csv not found'))
      return
    }

    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row) => {
        // Extract symbol and clean it
        const symbol = row.Symbol?.trim()
        const company = row.Company?.trim()
        const notes = row.Notes?.trim()

        if (symbol) {
          // Skip invalid symbols (private companies, indices, etc.)
          if (symbol.includes('(') ||
              symbol.includes('private') ||
              symbol.toLowerCase().includes('not') ||
              symbol === 'BTC' ||
              symbol === 'ETH' ||
              symbol === 'SOL' ||
              symbol === 'XRP' ||
              symbol === 'BONK') {
            console.log(`⏭️  Skipping: ${symbol} (${company})`)
            return
          }

          assets.push({
            symbol,
            company,
            notes
          })
        }
      })
      .on('end', () => {
        console.log(`✅ Parsed ${assets.length} valid symbols from CSV`)
        resolve(assets)
      })
      .on('error', (error) => {
        console.error('❌ Error parsing CSV:', error)
        reject(error)
      })
  })
}

/**
 * Get unique symbols from the CSV
 * @returns {Promise<Array<string>>} Array of unique stock symbols
 */
export async function getUniqueSymbols() {
  const assets = await parseAssetsCSV()
  const symbols = [...new Set(assets.map(asset => asset.symbol))]
  return symbols
}
