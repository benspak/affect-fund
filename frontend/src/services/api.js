// Centralized API service with retry logic and error handling
class ApiService {
  constructor() {
    this.baseURL = process.env.NODE_ENV === 'production' 
      ? 'https://affect-fund-backend.onrender.com' 
      : 'http://localhost:5001'
    this.retryAttempts = 3
    this.retryDelay = 1000 // 1 second
  }

  // Generic fetch with retry logic
  async fetchWithRetry(url, options = {}, attempt = 1) {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      return response
    } catch (error) {
      console.warn(`API call failed (attempt ${attempt}/${this.retryAttempts}):`, error.message)
      
      if (attempt < this.retryAttempts) {
        // Exponential backoff
        const delay = this.retryDelay * Math.pow(2, attempt - 1)
        await new Promise(resolve => setTimeout(resolve, delay))
        return this.fetchWithRetry(url, options, attempt + 1)
      }
      
      throw error
    }
  }

  // Health check endpoint
  async checkHealth() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/health`)
      return await response.json()
    } catch (error) {
      console.error('Health check failed:', error)
      throw new Error('Backend service is unavailable')
    }
  }

  // Debug endpoint
  async getDebugInfo() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/debug`)
      return await response.json()
    } catch (error) {
      console.error('Debug info failed:', error)
      throw error
    }
  }

  // Asset price endpoints
  async getCurrentAssetPrices() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/current-asset-prices`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch current asset prices:', error)
      throw new Error('Unable to load current asset prices')
    }
  }

  async getAssetPricesAtStart() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/asset-prices-at-start`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch asset prices at start:', error)
      throw new Error('Unable to load historical asset prices')
    }
  }

  async getPortfolioCurrentPrices() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/portfolio-current-prices`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch portfolio current prices:', error)
      throw new Error('Unable to load portfolio current prices')
    }
  }

  async getPortfolioPricesAtStart() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/portfolio-prices-at-start`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch portfolio prices at start:', error)
      throw new Error('Unable to load portfolio historical prices')
    }
  }

  // News endpoints
  async getEntrepreneurArticles() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/entrepreneur-articles`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch entrepreneur articles:', error)
      throw new Error('Unable to load entrepreneur news')
    }
  }

  async getCoinTelegraphArticles() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/cointelegraph-articles`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch CoinTelegraph articles:', error)
      throw new Error('Unable to load cryptocurrency news')
    }
  }

  async getHackerNoonFinanceArticles() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/hackernoon-finance-articles`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch HackerNoon finance articles:', error)
      throw new Error('Unable to load finance articles')
    }
  }

  async getNewsData() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/news-data`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch news data:', error)
      throw new Error('Unable to load news data')
    }
  }

  // Yahoo gainers endpoints
  async getYahooGainersList() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/yahoo-gainers`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch Yahoo gainers list:', error)
      throw new Error('Unable to load market gainers list')
    }
  }

  async getYahooGainers(filename) {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/yahoo-gainers/${filename}`)
      return await response.json()
    } catch (error) {
      console.error(`Failed to fetch Yahoo gainers file ${filename}:`, error)
      throw new Error(`Unable to load market gainers data for ${filename}`)
    }
  }
}

// Create and export a singleton instance
const apiService = new ApiService()
export default apiService
