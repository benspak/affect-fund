import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import { startPriceMonitoring, getLatestPrices, getPriceBySymbol } from './jobs/priceMonitor.js'
import { testFinnhubConnection } from './services/finnhubService.js'
import { startScheduledPriceFetching } from './fetch-asset-prices.js'
import {
  getLatestPrices as getLatestPricesFromDB,
  getPriceHistory,
  getPriceStatistics,
  getDatabaseStats
} from './database/db.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001

// Security middleware
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})
app.use(limiter)

// Body parsing middleware
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Affect.fund API'
  })
})

// ETF data endpoint
app.get('/api/etf-prospectus', (req, res) => {
  const prospectus = {
    lastUpdated: new Date().toISOString(),
    categories: [
      {
        id: 'core-equity',
        name: '🏛 Core Equity Bedrock',
        description: 'Foundational equity positions for long-term growth',
        stocks: [
          { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', type: 'ETF' },
          { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', type: 'ETF' },
          { symbol: 'IVV', name: 'iShares Core S&P 500 ETF', type: 'ETF' },
          { symbol: 'SCHD', name: 'Schwab U.S. Dividend Equity ETF', type: 'ETF' },
          { symbol: 'USMV', name: 'iShares MSCI USA Min Vol Factor ETF', type: 'ETF' }
        ]
      },
      {
        id: 'ai-compute',
        name: '💻 AI Compute, Chips & Cloud Infrastructure',
        description: 'The backbone of AI revolution and digital transformation',
        stocks: [
          { symbol: 'SOXX', name: 'iShares Semiconductor ETF', type: 'ETF' },
          { symbol: 'SMH', name: 'VanEck Semiconductor ETF', type: 'ETF' },
          { symbol: 'XSD', name: 'SPDR S&P Semiconductor ETF', type: 'ETF' },
          { symbol: 'NVDA', name: 'NVIDIA', type: 'Stock' },
          { symbol: 'AVGO', name: 'Broadcom', type: 'Stock' },
          { symbol: 'MU', name: 'Micron Technology', type: 'Stock' },
          { symbol: 'EQIX', name: 'Equinix (data center REIT)', type: 'Stock' },
          { symbol: 'DLR', name: 'Digital Realty Trust (data center REIT)', type: 'Stock' },
          { symbol: 'PAVE', name: 'Global X U.S. Infrastructure Development ETF', type: 'ETF' },
          { symbol: 'XLU', name: 'Utilities Select Sector SPDR ETF', type: 'ETF' }
        ]
      },
      {
        id: 'healthcare',
        name: '💊 Healthcare & Biopharma',
        description: 'Innovation in medicine and pharmaceutical breakthroughs',
        stocks: [
          { symbol: 'XLV', name: 'Health Care Select Sector SPDR ETF', type: 'ETF' },
          { symbol: 'LLY', name: 'Eli Lilly', type: 'Stock' },
          { symbol: 'NVO', name: 'Novo Nordisk', type: 'Stock' }
        ]
      },
      {
        id: 'industrial',
        name: '⚙️ Industrial Reshoring & Manufacturing',
        description: 'American manufacturing renaissance and supply chain resilience',
        stocks: [
          { symbol: 'XLI', name: 'Industrial Select Sector SPDR ETF', type: 'ETF' }
        ]
      },
      {
        id: 'gold-assets',
        name: '🪙 Gold & Real Assets',
        description: 'Inflation hedge and store of value',
        stocks: [
          { symbol: 'GLD', name: 'SPDR Gold Shares', type: 'ETF' },
          { symbol: 'IAU', name: 'iShares Gold Trust', type: 'ETF' }
        ]
      },
      {
        id: 'crypto',
        name: '₿ Crypto Core & Tokenization Tailwinds',
        description: 'Digital assets and blockchain infrastructure',
        stocks: [
          { symbol: 'IBIT', name: 'iShares Bitcoin Trust', type: 'ETF' },
          { symbol: 'FBTC', name: 'Fidelity Wise Origin Bitcoin Fund', type: 'ETF' },
          { symbol: 'ARKB', name: 'ARK 21Shares Bitcoin ETF', type: 'ETF' },
          { symbol: 'EETH', name: 'VanEck Ethereum ETF', type: 'ETF' },
          { symbol: 'ETHA', name: 'Bitwise Ethereum ETF', type: 'ETF' }
        ]
      },
      {
        id: 'financials',
        name: '💵 Financials & Market Infrastructure',
        description: 'Banking and financial services sector',
        stocks: [
          { symbol: 'XLF', name: 'Financial Select Sector SPDR ETF', type: 'ETF' },
          { symbol: 'JPM', name: 'JPMorgan Chase', type: 'Stock' },
          { symbol: 'GS', name: 'Goldman Sachs', type: 'Stock' }
        ]
      }
    ]
  }

  res.json(prospectus)
})

// Investment performance endpoint
app.get('/api/performance', (req, res) => {
  const performance = {
    lastUpdated: new Date().toISOString(),
    metrics: {
      averageAnnualReturn: 24.7,
      riskAdjustedPerformance: 95,
      assetsUnderManagement: 2100000000,
      totalPicks: 35,
      sharpeRatio: 1.8,
      maxDrawdown: -8.2,
      winRate: 87.5
    },
    timeframes: {
      '1Y': 24.7,
      '3Y': 18.3,
      '5Y': 22.1,
      '10Y': 19.8
    }
  }

  res.json(performance)
})

// Get all latest prices from Finnhub
app.get('/api/prices', (req, res) => {
  try {
    const priceData = getLatestPrices()

    res.json({
      success: true,
      data: priceData.prices,
      lastUpdate: priceData.lastUpdate,
      count: priceData.count
    })
  } catch (error) {
    console.error('Error fetching prices:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch prices',
      message: error.message
    })
  }
})

// Get price for a specific symbol
app.get('/api/prices/:symbol', (req, res) => {
  try {
    const { symbol } = req.params
    const price = getPriceBySymbol(symbol.toUpperCase())

    if (price) {
      res.json({
        success: true,
        data: price
      })
    } else {
      res.status(404).json({
        success: false,
        error: 'Symbol not found',
        message: `No price data available for ${symbol}`
      })
    }
  } catch (error) {
    console.error('Error fetching price:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch price',
      message: error.message
    })
  }
})

// Get top gainers and losers
app.get('/api/prices/market/movers', (req, res) => {
  try {
    const priceData = getLatestPrices()
    const prices = priceData.prices

    // Sort by percent change
    const sortedByChange = [...prices].sort((a, b) => b.percentChange - a.percentChange)

    const topGainers = sortedByChange.slice(0, 10)
    const topLosers = sortedByChange.slice(-10).reverse()

    res.json({
      success: true,
      data: {
        topGainers,
        topLosers,
        lastUpdate: priceData.lastUpdate
      }
    })
  } catch (error) {
    console.error('Error fetching market movers:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch market movers',
      message: error.message
    })
  }
})

// Database API endpoints

// Get all latest prices from database
app.get('/api/db/prices/latest', (req, res) => {
  try {
    const prices = getLatestPricesFromDB()

    res.json({
      success: true,
      count: prices.length,
      data: prices
    })
  } catch (error) {
    console.error('Error fetching latest prices from database:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch prices from database',
      message: error.message
    })
  }
})

// Get price history for a specific symbol
app.get('/api/db/prices/history/:symbol', (req, res) => {
  try {
    const { symbol } = req.params
    const limit = parseInt(req.query.limit) || 30

    const history = getPriceHistory(symbol.toUpperCase(), limit)

    if (history.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No history found',
        message: `No price history available for ${symbol}`
      })
    }

    res.json({
      success: true,
      symbol: symbol.toUpperCase(),
      count: history.length,
      data: history
    })
  } catch (error) {
    console.error('Error fetching price history:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch price history',
      message: error.message
    })
  }
})

// Get price statistics for a symbol
app.get('/api/db/prices/stats/:symbol', (req, res) => {
  try {
    const { symbol } = req.params
    const days = parseInt(req.query.days) || 30

    const stats = getPriceStatistics(symbol.toUpperCase(), days)

    if (!stats) {
      return res.status(404).json({
        success: false,
        error: 'No statistics found',
        message: `No statistics available for ${symbol}`
      })
    }

    res.json({
      success: true,
      symbol: symbol.toUpperCase(),
      period: `${days} days`,
      data: stats
    })
  } catch (error) {
    console.error('Error fetching price statistics:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch price statistics',
      message: error.message
    })
  }
})

// Get database statistics
app.get('/api/db/stats', (req, res) => {
  try {
    const stats = getDatabaseStats()

    res.json({
      success: true,
      data: stats
    })
  } catch (error) {
    console.error('Error fetching database stats:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch database statistics',
      message: error.message
    })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.listen(PORT, async () => {
  console.log(`🚀 Affect.fund API server running on port ${PORT}`)
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`)

  // Test Finnhub connection
  console.log('\n🔍 Testing Finnhub API connection...')
  const isConnected = await testFinnhubConnection()

  if (isConnected) {
    console.log('✅ Finnhub API connection successful')

    // Start scheduled price fetching service (runs once per day at 9:00 AM)
    // This service updates the JSON file and database
    console.log('\n📅 Starting scheduled price fetching service...')
    startScheduledPriceFetching()

    // Also start the in-memory price monitoring for real-time API endpoints
    // startPriceMonitoring()
  } else {
    console.error('❌ Finnhub API connection failed. Please check your FINNHUB_API_KEY in .env')
    console.log('⚠️  Price services not started')
  }
})
