import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  generateAIPricePrediction,
  generateMultiplePredictions,
  generateComprehensiveAnalysis,
  getDataSourceStats,
  loadAllDataSources
} from './services/aiPredictionService.js'
import { AuthService } from './services/authService.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5001

// CORS configuration
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  'https://affect.fund',
  'https://www.affect.fund',
  'https://affect-fund-backend.onrender.com'
]

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true)

    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true)
    } else {
      console.log('CORS blocked origin:', origin)
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  optionsSuccessStatus: 200
}))

// Additional CORS headers for better compatibility
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', req.headers.origin || '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
  res.header('Access-Control-Allow-Credentials', 'true')

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.sendStatus(200)
  } else {
    next()
  }
})

app.use(express.json())

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
    origin: req.headers.origin || 'no-origin'
  })
})

// Debug endpoint to check CORS and connectivity
app.get('/api/debug', (req, res) => {
  res.json({
    headers: req.headers,
    method: req.method,
    url: req.url,
    origin: req.headers.origin,
    userAgent: req.headers['user-agent'],
    timestamp: new Date().toISOString()
  })
})

// Helper function to read JSON files
function readJsonFile(filename) {
  try {
    const filePath = path.join(__dirname, 'data', filename)
    const data = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error(`Error reading ${filename}:`, error.message)
    return null
  }
}

// API endpoints for JSON data
app.get('/api/data/asset-prices-at-start', (req, res) => {
  const data = readJsonFile('asset_prices_at_start.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Asset prices data not found' })
  }
})

app.get('/api/data/current-asset-prices', (req, res) => {
  const data = readJsonFile('current_asset_prices.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Current asset prices data not found' })
  }
})

app.get('/api/data/portfolio-prices-at-start', (req, res) => {
  const data = readJsonFile('portfolio_prices_at_start.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Portfolio prices data not found' })
  }
})

app.get('/api/data/portfolio-current-prices', (req, res) => {
  const data = readJsonFile('portfolio_current_prices.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Portfolio current prices data not found' })
  }
})

app.get('/api/data/entrepreneur-articles', (req, res) => {
  const data = readJsonFile('entrepreneur-articles.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Entrepreneur articles data not found' })
  }
})

app.get('/api/data/cointelegraph-articles', (req, res) => {
  const data = readJsonFile('cointelegraph-articles.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'CoinTelegraph articles data not found' })
  }
})

app.get('/api/data/hackernoon-finance-articles', (req, res) => {
  const data = readJsonFile('hackernoon-finance-articles.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'HackerNoon finance articles data not found' })
  }
})

app.get('/api/data/news-data', (req, res) => {
  const data = readJsonFile('news_data.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'News data not found' })
  }
})

// Yahoo gainers endpoints
app.get('/api/data/yahoo-gainers/:filename', (req, res) => {
  try {
    const { filename } = req.params
    const filePath = path.join(__dirname, 'data', 'gainers', filename)
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
    res.json(data)
  } catch (error) {
    console.error(`Error reading gainers file ${req.params.filename}:`, error.message)
    res.status(404).json({ error: 'Gainers data not found' })
  }
})

// List available gainers files
app.get('/api/data/yahoo-gainers', (req, res) => {
  try {
    const gainersDir = path.join(__dirname, 'data', 'gainers')
    const files = fs.readdirSync(gainersDir)
      .filter(file => file.endsWith('.json'))
      .sort()
      .reverse() // Most recent first

    res.json({ files })
  } catch (error) {
    console.error('Error reading gainers directory:', error.message)
    res.status(500).json({ error: 'Could not read gainers directory' })
  }
})

// Top performers endpoints
app.get('/api/data/top-50-percent-asset-performers', (req, res) => {
  const data = readJsonFile('top_50_percent_asset_performers.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Top 50% asset performers data not found' })
  }
})

app.get('/api/data/top-50-percent-portfolio-performers', (req, res) => {
  const data = readJsonFile('top_50_percent_portfolio_performers.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Top 50% portfolio performers data not found' })
  }
})

app.get('/api/data/top-performers', (req, res) => {
  const data = readJsonFile('top_performers.json')
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Combined top performers data not found' })
  }
})

// =========================================
// AUTHENTICATION ENDPOINTS
// =========================================

// Request passwordless login
app.post('/api/auth/request-login', async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({
        error: 'Email address is required',
        code: 'MISSING_EMAIL'
      })
    }

    if (!AuthService.isValidEmail(email)) {
      return res.status(400).json({
        error: 'Please provide a valid email address',
        code: 'INVALID_EMAIL'
      })
    }

    // Check rate limiting
    if (!AuthService.canSendEmail(email)) {
      return res.status(429).json({
        error: 'Too many requests. Please wait before requesting another login link.',
        code: 'RATE_LIMITED'
      })
    }

    await AuthService.sendLoginEmail(email)

    res.json({
      success: true,
      message: 'Login link sent to your email. Please check your inbox and spam folder.',
      email: email
    })
  } catch (error) {
    console.error('Request login error:', error.message)

    if (error.message.includes('Failed to send email')) {
      return res.status(500).json({
        error: 'Failed to send login email. Please try again later.',
        code: 'EMAIL_SEND_FAILED'
      })
    }

    res.status(500).json({
      error: 'An error occurred while processing your request. Please try again.',
      code: 'INTERNAL_ERROR'
    })
  }
})

// Verify auth token and exchange for JWT
app.post('/api/auth/verify-token', async (req, res) => {
  try {
    const { token } = req.body

    if (!token) {
      return res.status(400).json({
        error: 'Authentication token is required',
        code: 'MISSING_TOKEN'
      })
    }

    const email = AuthService.verifyAuthToken(token)
    const accessToken = AuthService.generateAccessToken(email)
    const refreshToken = AuthService.generateRefreshToken(email)

    res.json({
      success: true,
      accessToken,
      refreshToken,
      email,
      message: 'Authentication successful'
    })
  } catch (error) {
    console.error('Verify token error:', error.message)

    let statusCode = 401
    let errorCode = 'INVALID_TOKEN'

    if (error.message.includes('expired')) {
      errorCode = 'TOKEN_EXPIRED'
    } else if (error.message.includes('used')) {
      errorCode = 'TOKEN_USED'
    }

    res.status(statusCode).json({
      error: error.message,
      code: errorCode
    })
  }
})

// Refresh access token
app.post('/api/auth/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(400).json({
        error: 'Refresh token is required',
        code: 'MISSING_REFRESH_TOKEN'
      })
    }

    const decoded = AuthService.verifyToken(refreshToken)

    if (decoded.type !== 'refresh') {
      return res.status(401).json({
        error: 'Invalid refresh token',
        code: 'INVALID_REFRESH_TOKEN'
      })
    }

    const newAccessToken = AuthService.generateAccessToken(decoded.email)

    res.json({
      success: true,
      accessToken: newAccessToken,
      email: decoded.email
    })
  } catch (error) {
    console.error('Refresh token error:', error.message)
    res.status(401).json({
      error: 'Invalid or expired refresh token',
      code: 'INVALID_REFRESH_TOKEN'
    })
  }
})

// Verify current token status
app.get('/api/auth/verify', AuthService.authenticateToken.bind(AuthService), (req, res) => {
  res.json({
    success: true,
    user: req.user,
    message: 'Token is valid'
  })
})

// =========================================
// PHASE 1: NEW ANALYSIS ENDPOINTS
// =========================================



// AI Prediction Endpoints (Protected)
app.get('/api/predictions/ai/:symbol', AuthService.authenticateToken.bind(AuthService), async (req, res) => {
  try {
    const { symbol } = req.params
    const { timeframe = '7d', userQuery = null } = req.query

    const result = await generateAIPricePrediction(symbol.toUpperCase(), { timeframe, userQuery })
    res.json(result)
  } catch (error) {
    console.error('AI prediction error:', error.message)
    res.status(500).json({ error: 'Failed to generate AI prediction' })
  }
})

app.post('/api/predictions/ai/batch', AuthService.authenticateToken.bind(AuthService), async (req, res) => {
  try {
    const { symbols, timeframe = '7d' } = req.body

    if (!symbols || !Array.isArray(symbols)) {
      return res.status(400).json({ error: 'Symbols array is required' })
    }

    const results = await generateMultiplePredictions(symbols, { timeframe })
    res.json(results)
  } catch (error) {
    console.error('Batch AI prediction error:', error.message)
    res.status(500).json({ error: 'Failed to generate AI predictions for multiple symbols' })
  }
})

// Comprehensive Financial Analysis Endpoints
app.post('/api/analysis/comprehensive', AuthService.authenticateToken.bind(AuthService), async (req, res) => {
  try {
    const { query, userQuery = null, options = {} } = req.body

    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return res.status(400).json({ error: 'Analysis query is required' })
    }

    if (query.length > 2000) {
      return res.status(400).json({ error: 'Query too long. Maximum 2000 characters.' })
    }

    const result = await generateComprehensiveAnalysis(query.trim(), { ...options, userQuery })
    res.json(result)
  } catch (error) {
    console.error('Comprehensive analysis error:', error.message)
    res.status(500).json({ error: 'Failed to generate comprehensive analysis' })
  }
})

// Data Source Statistics Endpoint
app.get('/api/data/stats', async (req, res) => {
  try {
    const stats = await getDataSourceStats()
    res.json(stats)
  } catch (error) {
    console.error('Data stats error:', error.message)
    res.status(500).json({ error: 'Failed to get data statistics' })
  }
})

// Load All Data Sources Endpoint (for debugging)
app.get('/api/data/all', async (req, res) => {
  try {
    const allData = await loadAllDataSources()
    res.json(allData)
  } catch (error) {
    console.error('Load all data error:', error.message)
    res.status(500).json({ error: 'Failed to load all data sources' })
  }
})

app.listen(PORT, () => {
  console.log(`\n🚀 Affect.Fund API Server`)
  console.log(`📡 Listening on port ${PORT}`)
  console.log(`🔗 http://localhost:${PORT}\n`)
})
