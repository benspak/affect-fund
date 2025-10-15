import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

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

app.listen(PORT, () => {
  console.log(`\n🚀 Affect.Fund API Server`)
  console.log(`📡 Listening on port ${PORT}`)
  console.log(`🔗 http://localhost:${PORT}\n`)
})
