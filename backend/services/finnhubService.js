import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()

const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY
const FINNHUB_BASE_URL = 'https://finnhub.io/api/v1'

/**
 * Fetch stock quote from Finnhub API
 * @param {string} symbol - Stock ticker symbol
 * @returns {Promise<Object>} Stock quote data
 */
export async function getStockQuote(symbol) {
  try {
    const response = await axios.get(`${FINNHUB_BASE_URL}/quote`, {
      params: {
        symbol: symbol,
        token: FINNHUB_API_KEY
      }
    })

    const data = response.data

    // Check if the API returned valid data
    if (!data || data.c === 0) {
      console.warn(`⚠️  No data returned for symbol: ${symbol}`)
      return null
    }

    return {
      symbol: symbol,
      currentPrice: data.c,        // Current price
      change: data.d,              // Change
      percentChange: data.dp,      // Percent change
      highPrice: data.h,           // High price of the day
      lowPrice: data.l,            // Low price of the day
      openPrice: data.o,           // Open price of the day
      previousClose: data.pc,      // Previous close price
      timestamp: Date.now()
    }
  } catch (error) {
    console.error(`❌ Error fetching quote for ${symbol}:`, error.message)

    // Handle rate limiting
    if (error.response?.status === 429) {
      console.error('⚠️  Finnhub API rate limit exceeded. Consider upgrading your plan.')
    }

    return null
  }
}

/**
 * Fetch multiple stock quotes with rate limiting
 * @param {Array<string>} symbols - Array of stock ticker symbols
 * @param {number} delayMs - Delay between requests in milliseconds
 * @returns {Promise<Array<Object>>} Array of stock quote data
 */
export async function getMultipleStockQuotes(symbols, delayMs = 1000) {
  const quotes = []

  console.log(`📊 Fetching quotes for ${symbols.length} symbols...`)

  for (let i = 0; i < symbols.length; i++) {
    const symbol = symbols[i]

    // Add delay to avoid rate limiting (Finnhub free tier: 60 calls/minute)
    if (i > 0) {
      await new Promise(resolve => setTimeout(resolve, delayMs))
    }

    const quote = await getStockQuote(symbol)

    if (quote) {
      quotes.push(quote)
      console.log(`✓ ${symbol}: $${quote.currentPrice} (${quote.percentChange >= 0 ? '+' : ''}${quote.percentChange?.toFixed(2)}%)`)
    } else {
      console.log(`✗ ${symbol}: Failed to fetch`)
    }
  }

  console.log(`✅ Successfully fetched ${quotes.length}/${symbols.length} quotes`)

  return quotes
}

/**
 * Test Finnhub API connection
 * @returns {Promise<boolean>} True if connection successful
 */
export async function testFinnhubConnection() {
  try {
    const quote = await getStockQuote('AAPL')
    return quote !== null
  } catch (error) {
    console.error('❌ Finnhub connection test failed:', error.message)
    return false
  }
}
