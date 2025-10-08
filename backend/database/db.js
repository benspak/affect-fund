import Database from 'better-sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Database file path
const DB_PATH = path.join(__dirname, '../data/price_history.db')

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH)
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
  console.log('📁 Created data directory:', dataDir)
}

// Initialize database connection
const db = new Database(DB_PATH)

// Enable WAL mode for better concurrency
db.pragma('journal_mode = WAL')

console.log('📊 Database initialized at:', DB_PATH)

/**
 * Initialize database schema
 */
export function initializeDatabase() {
  console.log('🔧 Initializing database schema...')

  // Create price_history table
  db.exec(`
    CREATE TABLE IF NOT EXISTS price_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      symbol TEXT NOT NULL,
      company TEXT NOT NULL,
      notes TEXT,
      current_price REAL,
      change REAL,
      percent_change REAL,
      high_price REAL,
      low_price REAL,
      open_price REAL,
      previous_close REAL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(symbol, timestamp)
    )
  `)

  // Create indexes for faster queries
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_symbol ON price_history(symbol);
    CREATE INDEX IF NOT EXISTS idx_timestamp ON price_history(timestamp);
    CREATE INDEX IF NOT EXISTS idx_symbol_timestamp ON price_history(symbol, timestamp);
  `)

  // Create a summary table for latest prices
  db.exec(`
    CREATE TABLE IF NOT EXISTS latest_prices (
      symbol TEXT PRIMARY KEY,
      company TEXT NOT NULL,
      notes TEXT,
      current_price REAL,
      change REAL,
      percent_change REAL,
      high_price REAL,
      low_price REAL,
      open_price REAL,
      previous_close REAL,
      last_updated DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  console.log('✅ Database schema initialized successfully')
}

/**
 * Save price snapshot to database
 * @param {Array<Object>} assets - Array of asset objects with price details
 * @returns {number} Number of records saved
 */
export function savePriceSnapshot(assets) {
  const timestamp = new Date().toISOString()

  // Prepare insert statements
  const insertHistory = db.prepare(`
    INSERT OR REPLACE INTO price_history
    (symbol, company, notes, current_price, change, percent_change,
     high_price, low_price, open_price, previous_close, timestamp)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  const updateLatest = db.prepare(`
    INSERT OR REPLACE INTO latest_prices
    (symbol, company, notes, current_price, change, percent_change,
     high_price, low_price, open_price, previous_close, last_updated)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  // Use a transaction for better performance
  const insertMany = db.transaction((assets) => {
    let count = 0
    for (const asset of assets) {
      if (!asset.priceDetails) continue

      const { priceDetails } = asset

      // Insert into history
      insertHistory.run(
        asset.symbol,
        asset.company,
        asset.notes,
        priceDetails.currentPrice,
        priceDetails.change,
        priceDetails.percentChange,
        priceDetails.highPrice,
        priceDetails.lowPrice,
        priceDetails.openPrice,
        priceDetails.previousClose,
        timestamp
      )

      // Update latest prices
      updateLatest.run(
        asset.symbol,
        asset.company,
        asset.notes,
        priceDetails.currentPrice,
        priceDetails.change,
        priceDetails.percentChange,
        priceDetails.highPrice,
        priceDetails.lowPrice,
        priceDetails.openPrice,
        priceDetails.previousClose,
        timestamp
      )

      count++
    }
    return count
  })

  const savedCount = insertMany(assets)
  console.log(`💾 Saved ${savedCount} price records to database`)

  return savedCount
}

/**
 * Get latest prices for all symbols
 * @returns {Array<Object>} Array of latest price records
 */
export function getLatestPrices() {
  const stmt = db.prepare('SELECT * FROM latest_prices ORDER BY symbol')
  return stmt.all()
}

/**
 * Get price history for a specific symbol
 * @param {string} symbol - Stock ticker symbol
 * @param {number} limit - Number of historical records to return
 * @returns {Array<Object>} Array of historical price records
 */
export function getPriceHistory(symbol, limit = 30) {
  const stmt = db.prepare(`
    SELECT * FROM price_history
    WHERE symbol = ?
    ORDER BY timestamp DESC
    LIMIT ?
  `)
  return stmt.all(symbol, limit)
}

/**
 * Get price statistics for a symbol
 * @param {string} symbol - Stock ticker symbol
 * @param {number} days - Number of days to analyze
 * @returns {Object} Price statistics
 */
export function getPriceStatistics(symbol, days = 30) {
  const stmt = db.prepare(`
    SELECT
      symbol,
      COUNT(*) as data_points,
      AVG(current_price) as avg_price,
      MIN(current_price) as min_price,
      MAX(current_price) as max_price,
      AVG(percent_change) as avg_daily_change,
      MIN(timestamp) as first_record,
      MAX(timestamp) as last_record
    FROM price_history
    WHERE symbol = ?
      AND timestamp >= datetime('now', '-' || ? || ' days')
    GROUP BY symbol
  `)
  return stmt.get(symbol, days)
}

/**
 * Get database statistics
 * @returns {Object} Database statistics
 */
export function getDatabaseStats() {
  const totalRecords = db.prepare('SELECT COUNT(*) as count FROM price_history').get()
  const uniqueSymbols = db.prepare('SELECT COUNT(DISTINCT symbol) as count FROM price_history').get()
  const latestSnapshot = db.prepare('SELECT MAX(timestamp) as latest FROM price_history').get()
  const oldestSnapshot = db.prepare('SELECT MIN(timestamp) as oldest FROM price_history').get()
  const dbSize = fs.statSync(DB_PATH).size

  return {
    totalRecords: totalRecords.count,
    uniqueSymbols: uniqueSymbols.count,
    latestSnapshot: latestSnapshot.latest,
    oldestSnapshot: oldestSnapshot.oldest,
    databaseSizeMB: (dbSize / (1024 * 1024)).toFixed(2),
    databasePath: DB_PATH
  }
}

/**
 * Clean up old records (optional - keep last N days)
 * @param {number} daysToKeep - Number of days of history to keep
 * @returns {number} Number of records deleted
 */
export function cleanupOldRecords(daysToKeep = 365) {
  const stmt = db.prepare(`
    DELETE FROM price_history
    WHERE timestamp < datetime('now', '-' || ? || ' days')
  `)
  const result = stmt.run(daysToKeep)
  console.log(`🧹 Cleaned up ${result.changes} old records (keeping last ${daysToKeep} days)`)
  return result.changes
}

/**
 * Close database connection
 */
export function closeDatabase() {
  db.close()
  console.log('🔒 Database connection closed')
}

// Initialize on import
initializeDatabase()

export default db
