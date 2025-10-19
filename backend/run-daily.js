#!/usr/bin/env node

import { fetchAndUpdateAssetPrices } from './fetch-asset-prices.js'
import StockPerformanceAnalyzer from './analyze-stock-performance.js'
import fs from 'fs'
import path from 'path'

/**
 * Daily script that combines price fetching and performance analysis
 * Designed to be run via cron job at 5pm EST (10pm UTC)
 */

class DailyAnalysisRunner {
  constructor() {
    this.startTime = Date.now()
    this.logFile = path.join(process.cwd(), 'daily-analysis.log')
  }

  /**
   * Log message with timestamp
   * @param {string} message - Message to log
   * @param {string} level - Log level (INFO, ERROR, SUCCESS)
   */
  log(message, level = 'INFO') {
    const timestamp = new Date().toISOString()
    const logEntry = `[${timestamp}] [${level}] ${message}\n`

    console.log(logEntry.trim())

    // Append to log file
    try {
      fs.appendFileSync(this.logFile, logEntry)
    } catch (error) {
      console.error('Failed to write to log file:', error.message)
    }
  }

  /**
   * Calculate execution time and format it nicely
   * @returns {string} Formatted execution time
   */
  getExecutionTime() {
    const duration = Date.now() - this.startTime
    const minutes = Math.floor(duration / 60000)
    const seconds = Math.floor((duration % 60000) / 1000)
    return `${minutes}m ${seconds}s`
  }

  /**
   * Run the complete daily analysis process
   */
  async run() {
    this.log('🚀 Starting daily analysis process', 'INFO')
    this.log(`📅 Date: ${new Date().toLocaleDateString()}`, 'INFO')
    this.log(`🕐 Time: ${new Date().toLocaleTimeString()}`, 'INFO')

    try {
      // Step 1: Fetch and update asset prices
      this.log('📊 Step 1: Fetching and updating asset prices...', 'INFO')
      await fetchAndUpdateAssetPrices()
      this.log('✅ Asset price fetching completed successfully', 'SUCCESS')

      // Small delay to ensure files are written
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Step 2: Analyze stock performance
      this.log('📈 Step 2: Analyzing stock performance...', 'INFO')
      const analyzer = new StockPerformanceAnalyzer()
      analyzer.runAnalysis()
      this.log('✅ Stock performance analysis completed successfully', 'SUCCESS')

      // Step 3: Summary
      const executionTime = this.getExecutionTime()
      this.log(`🎉 Daily analysis completed successfully in ${executionTime}`, 'SUCCESS')
      this.log('📁 Check the data/ directory for updated files:', 'INFO')
      this.log('   - current_asset_prices.json', 'INFO')
      this.log('   - portfolio_current_prices.json', 'INFO')
      this.log('   - top_50_percent_asset_performers.json', 'INFO')
      this.log('   - top_50_percent_portfolio_performers.json', 'INFO')
      this.log('   - top_performers.json', 'INFO')

    } catch (error) {
      this.log(`❌ Daily analysis failed: ${error.message}`, 'ERROR')
      this.log(`Stack trace: ${error.stack}`, 'ERROR')

      // Exit with error code for cron monitoring
      process.exit(1)
    }
  }

  /**
   * Check if required data files exist
   * @returns {boolean} True if all required files exist
   */
  checkRequiredFiles() {
    const requiredFiles = [
      'data/asset_prices_at_start.json',
      'data/portfolio_prices_at_start.json'
    ]

    const missingFiles = requiredFiles.filter(file => {
      const filePath = path.join(process.cwd(), file)
      return !fs.existsSync(filePath)
    })

    if (missingFiles.length > 0) {
      this.log(`❌ Missing required files: ${missingFiles.join(', ')}`, 'ERROR')
      return false
    }

    this.log('✅ All required data files found', 'SUCCESS')
    return true
  }

  /**
   * Display system information
   */
  displaySystemInfo() {
    this.log('🖥️  System Information:', 'INFO')
    this.log(`   Node.js version: ${process.version}`, 'INFO')
    this.log(`   Platform: ${process.platform}`, 'INFO')
    this.log(`   Working directory: ${process.cwd()}`, 'INFO')
    this.log(`   Memory usage: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`, 'INFO')
  }
}

/**
 * Main execution function
 */
async function main() {
  const runner = new DailyAnalysisRunner()

  // Display system information
  runner.displaySystemInfo()

  // Check required files
  if (!runner.checkRequiredFiles()) {
    process.exit(1)
  }

  // Run the daily analysis
  await runner.run()
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Received SIGINT, shutting down gracefully...')
  process.exit(0)
})

process.on('SIGTERM', () => {
  console.log('\n🛑 Received SIGTERM, shutting down gracefully...')
  process.exit(0)
})

// Run if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main()
    .then(() => {
      process.exit(0)
    })
    .catch((error) => {
      console.error('❌ Fatal error:', error)
      process.exit(1)
    })
}

export default DailyAnalysisRunner
