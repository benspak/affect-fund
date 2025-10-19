// Centralized API service with retry logic and error handling
class ApiService {
  constructor() {
    this.baseURL = process.env.NODE_ENV === 'production'
      ? 'https://affect-fund-backend.onrender.com'
      : 'http://localhost:5001'
    this.retryAttempts = 3
    this.retryDelay = 1000 // 1 second

    // Get tokens from localStorage
    this.accessToken = localStorage.getItem('accessToken')
    this.refreshToken = localStorage.getItem('refreshToken')
  }

  // Set authentication tokens
  setTokens(accessToken, refreshToken) {
    this.accessToken = accessToken
    this.refreshToken = refreshToken
    localStorage.setItem('accessToken', accessToken)
    if (refreshToken) {
      localStorage.setItem('refreshToken', refreshToken)
    }
  }

  // Clear authentication tokens
  clearTokens() {
    this.accessToken = null
    this.refreshToken = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }

  // Get authentication headers
  getAuthHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    }

    if (this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`
    }

    return headers
  }

  // Generic fetch with retry logic
  async fetchWithRetry(url, options = {}, attempt = 1) {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          ...this.getAuthHeaders(),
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

  // Top performers endpoints
  async getTop50PercentAssetPerformers() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/top-50-percent-asset-performers`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch top 50% asset performers:', error)
      throw new Error('Unable to load top asset performers')
    }
  }

  async getTop50PercentPortfolioPerformers() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/top-50-percent-portfolio-performers`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch top 50% portfolio performers:', error)
      throw new Error('Unable to load top portfolio performers')
    }
  }

  async getTopPerformers() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/top-performers`)
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch combined top performers:', error)
      throw new Error('Unable to load combined top performers')
    }
  }

  // =========================================
  // PHASE 1: NEW ANALYSIS ENDPOINTS
  // =========================================



  // AI Predictions (Free)
  async generateAIPrediction(symbol, timeframe = '7d') {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/predictions/ai/${symbol}?timeframe=${timeframe}`)
      return await response.json()
    } catch (error) {
      console.error(`Failed to generate AI prediction for ${symbol}:`, error)
      throw error // Re-throw to preserve status codes
    }
  }

  async generateMultipleAIPredictions(symbols, timeframe = '7d') {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/predictions/ai/batch`, {
        method: 'POST',
        body: JSON.stringify({ symbols, timeframe })
      })
      return await response.json()
    } catch (error) {
      console.error('Failed to generate AI predictions for multiple symbols:', error)
      throw error // Re-throw to preserve status codes
    }
  }

  // Comprehensive Financial Analysis
  async generateComprehensiveAnalysis(query, options = {}) {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/analysis/comprehensive`, {
        method: 'POST',
        body: JSON.stringify({ query, options })
      })
      return await response.json()
    } catch (error) {
      console.error('Failed to generate comprehensive analysis:', error)
      throw error // Re-throw to preserve status codes
    }
  }

  // Data Source Statistics
  async getDataSourceStats() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/stats`)
      return await response.json()
    } catch (error) {
      console.error('Failed to get data source statistics:', error)
      throw error
    }
  }

  // Load All Data Sources (for debugging)
  async loadAllDataSources() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/data/all`)
      return await response.json()
    } catch (error) {
      console.error('Failed to load all data sources:', error)
      throw error
    }
  }

  // =========================================
  // AUTHENTICATION ENDPOINTS
  // =========================================

  // Request passwordless login
  async requestLogin(email) {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/auth/request-login`, {
        method: 'POST',
        body: JSON.stringify({ email })
      })
      return await response.json()
    } catch (error) {
      console.error('Failed to request login:', error)
      throw error
    }
  }

  // Verify auth token and exchange for JWT
  async verifyToken(token) {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/auth/verify-token`, {
        method: 'POST',
        body: JSON.stringify({ token })
      })
      const result = await response.json()

      if (result.success) {
        this.setTokens(result.accessToken, result.refreshToken)
      }

      return result
    } catch (error) {
      console.error('Failed to verify token:', error)

      // Provide more specific error messages
      if (error.message.includes('401')) {
        throw new Error('Invalid or expired authentication token. Please request a new login link.')
      } else if (error.message.includes('400')) {
        throw new Error('Invalid token format. Please request a new login link.')
      } else if (error.message.includes('429')) {
        throw new Error('Too many authentication attempts. Please wait a moment before trying again.')
      } else {
        throw new Error('Authentication failed. Please try requesting a new login link.')
      }
    }
  }

  // Refresh access token
  async refreshAccessToken() {
    try {
      if (!this.refreshToken) {
        throw new Error('No refresh token available')
      }

      const response = await this.fetchWithRetry(`${this.baseURL}/api/auth/refresh`, {
        method: 'POST',
        body: JSON.stringify({ refreshToken: this.refreshToken })
      })
      const result = await response.json()

      if (result.success) {
        this.setTokens(result.accessToken, this.refreshToken)
      }

      return result
    } catch (error) {
      console.error('Failed to refresh token:', error)
      this.clearTokens()
      throw error
    }
  }

  // Verify current token status
  async verifyTokenStatus() {
    try {
      const response = await this.fetchWithRetry(`${this.baseURL}/api/auth/verify`)
      return await response.json()
    } catch (error) {
      console.error('Failed to verify token status:', error)

      // If it's a 401 error, the token is invalid/expired
      if (error.message.includes('401')) {
        this.clearTokens()
        throw new Error('Authentication token expired. Please log in again.')
      }

      throw error
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.accessToken
  }

  // Get current user email from token
  getUserEmail() {
    try {
      if (!this.accessToken) return null

      // Decode JWT token (without verification for display purposes)
      const payload = JSON.parse(atob(this.accessToken.split('.')[1]))
      return payload.email
    } catch (error) {
      console.error('Failed to decode token:', error)
      return null
    }
  }
}

// Create and export a singleton instance
const apiService = new ApiService()
export default apiService
