import axios from 'axios'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getStockQuote } from './finnhubService.js'
import dotenv from 'dotenv'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const OPENAI_API_KEY = process.env.OPENAI_API_KEY
const OPENAI_BASE_URL = 'https://api.openai.com/v1'

/**
 * Comprehensive Financial Data Analysis Service
 * Dynamically loads all JSON files from /data directory and provides AI-powered analysis
 */

/**
 * Load all JSON files from the data directory
 * @returns {Promise<Object>} All loaded data sources
 */
export async function loadAllDataSources() {
  const dataSources = {
    assetPrices: null,
    assetPricesAtStart: null,
    newsData: null,
    cryptoNews: null,
    entrepreneurNews: null,
    financeNews: null,
    marketGainers: null,
    portfolioCurrent: null,
    portfolioStart: null,
    topPerformers: null,
    top50PercentAssetPerformers: null,
    top50PercentPortfolioPerformers: null,
    metadata: {
      totalDataPoints: 0,
      dataTypes: [],
      lastUpdated: new Date().toISOString()
    }
  }

  try {
    const dataDir = path.join(__dirname, '../data')

    // Load main JSON files
    const mainFiles = [
      'current_asset_prices.json',
      'asset_prices_at_start.json',
      'news_data.json',
      'cointelegraph-articles.json',
      'entrepreneur-articles.json',
      'hackernoon-finance-articles.json',
      'portfolio_current_prices.json',
      'portfolio_prices_at_start.json',
      'top_performers.json',
      'top_50_percent_asset_performers.json',
      'top_50_percent_portfolio_performers.json'
    ]

    for (const fileName of mainFiles) {
      const filePath = path.join(dataDir, fileName)
      if (fs.existsSync(filePath)) {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'))

        switch (fileName) {
          case 'current_asset_prices.json':
            dataSources.assetPrices = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('Current Asset Prices')
            break
          case 'asset_prices_at_start.json':
            dataSources.assetPricesAtStart = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('Asset Prices at Start')
            break
          case 'news_data.json':
            dataSources.newsData = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('News Data')
            break
          case 'cointelegraph-articles.json':
            dataSources.cryptoNews = data.articles || data
            dataSources.metadata.totalDataPoints += dataSources.cryptoNews.length
            dataSources.metadata.dataTypes.push('Crypto News')
            break
          case 'entrepreneur-articles.json':
            dataSources.entrepreneurNews = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('Entrepreneur News')
            break
          case 'hackernoon-finance-articles.json':
            dataSources.financeNews = data.articles || data
            dataSources.metadata.totalDataPoints += dataSources.financeNews.length
            dataSources.metadata.dataTypes.push('Finance News')
            break
          case 'portfolio_current_prices.json':
            dataSources.portfolioCurrent = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('Portfolio Current Prices')
            break
          case 'portfolio_prices_at_start.json':
            dataSources.portfolioStart = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('Portfolio Start Prices')
            break
          case 'top_performers.json':
            dataSources.topPerformers = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('Top Performers')
            break
          case 'top_50_percent_asset_performers.json':
            dataSources.top50PercentAssetPerformers = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('Top 50% Asset Performers')
            break
          case 'top_50_percent_portfolio_performers.json':
            dataSources.top50PercentPortfolioPerformers = data
            dataSources.metadata.totalDataPoints += data.length
            dataSources.metadata.dataTypes.push('Top 50% Portfolio Performers')
            break
        }
      }
    }

    // Load gainers directory (latest file)
    const gainersDir = path.join(dataDir, 'gainers')
    if (fs.existsSync(gainersDir)) {
      const gainerFiles = fs.readdirSync(gainersDir).filter(file => file.endsWith('.json'))
      if (gainerFiles.length > 0) {
        const latestGainerFile = gainerFiles.sort().pop()
        const gainerData = JSON.parse(fs.readFileSync(path.join(gainersDir, latestGainerFile), 'utf-8'))
        dataSources.marketGainers = gainerData.stocks || gainerData
        dataSources.metadata.totalDataPoints += dataSources.marketGainers.length
        dataSources.metadata.dataTypes.push('Market Gainers')
      }
    }

    console.log(`Loaded ${dataSources.metadata.totalDataPoints} data points from ${dataSources.metadata.dataTypes.length} sources`)
    return dataSources

  } catch (error) {
    console.error('Error loading data sources:', error.message)
    return dataSources
  }
}

/**
 * Generate comprehensive financial analysis using all available data
 * @param {string} query - User's financial analysis query
 * @param {Object} options - Analysis options
 * @returns {Promise<Object>} Comprehensive analysis results
 */
export async function generateComprehensiveAnalysis(query, options = {}) {
  try {
    const {
      includeDataSummary = true,
      analysisDepth = 'comprehensive', // basic, detailed, comprehensive
      focusAreas = [], // specific areas to focus on
      timeframe = 'current' // current, historical, trend
    } = options

    // Load all data sources
    const allData = await loadAllDataSources()

    // Generate AI analysis
    const analysis = await performComprehensiveAnalysis(query, allData, options)

    return {
      success: true,
      query,
      analysis,
      dataSummary: includeDataSummary ? createDataSummary(allData) : null,
      metadata: {
        analysisDepth,
        focusAreas,
        timeframe,
        generatedAt: new Date().toISOString(),
        dataPoints: allData.metadata.totalDataPoints
      }
    }

  } catch (error) {
    console.error('Error generating comprehensive analysis:', error.message)
    return {
      success: false,
      error: error.message,
      analysis: null
    }
  }
}

/**
 * Generate AI-powered price prediction for a stock
 * @param {string} symbol - Stock ticker symbol
 * @param {Object} options - Prediction options
 * @returns {Promise<Object>} AI prediction results
 */
export async function generateAIPricePrediction(symbol, options = {}) {
  try {
    const {
      timeframe = '7d',
      includeReasoning = true,
      confidenceThreshold = 0.6
    } = options

    // Load all data sources for context
    const allData = await loadAllDataSources()

    // Get current price data
    const priceData = await getStockQuote(symbol)
    if (!priceData) {
      return {
        symbol,
        error: 'Unable to fetch current price data',
        prediction: null
      }
    }

    // Generate AI prediction with comprehensive context
    const prediction = await performStockPrediction(symbol, priceData, allData, timeframe)

    // Calculate confidence score
    const confidence = calculatePredictionConfidence(prediction, allData)

    if (confidence < confidenceThreshold) {
      return {
        symbol,
        prediction: null,
        confidence,
        reasoning: 'Prediction confidence below threshold',
        warning: 'Low confidence prediction - consider additional analysis'
      }
    }

    // Format prediction results
    const formattedPrediction = formatPredictionResults(prediction, priceData.currentPrice, timeframe)

    return {
      symbol,
      prediction: formattedPrediction,
      confidence,
      reasoning: includeReasoning ? prediction.reasoning : undefined,
      dataSources: {
        currentPrice: priceData.currentPrice,
        lastUpdated: new Date().toISOString()
      }
    }

  } catch (error) {
    console.error(`Error generating AI prediction for ${symbol}:`, error.message)
    return {
      symbol,
      error: error.message,
      prediction: null
    }
  }
}

/**
 * Perform comprehensive analysis using OpenAI
 */
async function performComprehensiveAnalysis(query, dataSources, options) {
  try {
    const prompt = createComprehensiveAnalysisPrompt(query, dataSources, options)

    const response = await axios.post(`${OPENAI_BASE_URL}/chat/completions`, {
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an expert financial analyst and speculative growth investor with access to comprehensive market data. You excel at:

1. Analyzing multiple data sources to identify investment opportunities
2. Providing actionable insights for speculative growth investing
3. Identifying trends, patterns, and correlations across different asset classes
4. Making data-driven recommendations for high-growth potential investments
5. Assessing risk-reward ratios for speculative positions
6. Understanding market sentiment and momentum indicators

You provide clear, actionable insights with specific recommendations backed by data analysis. You think like a sophisticated investor looking for asymmetric risk-reward opportunities.`
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000
    }, {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    })

    const analysisText = response.data.choices[0].message.content
    return parseComprehensiveAnalysisResponse(analysisText)

  } catch (error) {
    console.error('OpenAI API error for comprehensive analysis:', error.message)
    return {
      analysis: 'Unable to generate analysis due to API error',
      insights: [],
      recommendations: [],
      error: error.message
    }
  }
}

/**
 * Create comprehensive analysis prompt
 */
function createComprehensiveAnalysisPrompt(query, dataSources, options) {
  const dataSummary = createDetailedDataSummary(dataSources)

  return `As a financial expert and speculative growth investor, analyze the following query using all available data:

USER QUERY: "${query}"

${dataSummary}

ANALYSIS REQUIREMENTS:
- Focus on speculative growth opportunities with high upside potential
- Identify trends and patterns across different data sources
- Provide specific, actionable investment recommendations
- Assess risk-reward ratios for each recommendation
- Consider market sentiment and momentum indicators
- Look for asymmetric opportunities where potential upside significantly exceeds downside risk
- Analyze top performing assets to identify winning patterns and strategies
- Compare current opportunities against historical top performers
- Identify assets that could join the top performers list
- Consider both asset-level and portfolio-level performance trends

Please provide a comprehensive analysis in the following JSON format:
{
  "executiveSummary": "Brief overview of key findings and recommendations",
  "detailedAnalysis": "Comprehensive analysis addressing the user's query",
  "keyInsights": ["insight1", "insight2", "insight3", "insight4", "insight5"],
  "investmentOpportunities": [
    {
      "asset": "symbol/name",
      "opportunity": "description",
      "upsidePotential": "percentage or range",
      "riskLevel": "low/medium/high",
      "timeframe": "short/medium/long term",
      "reasoning": "data-driven explanation"
    }
  ],
  "marketTrends": ["trend1", "trend2", "trend3"],
  "riskFactors": ["risk1", "risk2", "risk3"],
  "sentimentAnalysis": "Overall market sentiment based on news and data",
  "recommendations": [
    {
      "action": "buy/sell/hold/watch",
      "asset": "symbol",
      "reasoning": "explanation",
      "confidence": "percentage"
    }
  ],
  "dataHighlights": ["key data point 1", "key data point 2", "key data point 3"],
  "confidence": "overall confidence in analysis (0-100)"
}

Focus on:
1. Drawing meaningful conclusions from the comprehensive dataset
2. Identifying high-growth potential opportunities
3. Providing specific, actionable recommendations
4. Highlighting key data points that support your analysis
5. Assessing both opportunities and risks
6. Being specific about what the data shows vs. what it doesn't show`
}

/**
 * Create detailed data summary for the prompt
 */
function createDetailedDataSummary(dataSources) {
  let summary = `COMPREHENSIVE DATA OVERVIEW:
Total Data Points: ${dataSources.metadata.totalDataPoints}
Data Sources: ${dataSources.metadata.dataTypes.join(', ')}

`

  // Asset Prices Analysis
  if (dataSources.assetPrices && dataSources.assetPricesAtStart) {
    const topPerformers = dataSources.assetPrices
      .filter(asset => asset.priceDetails && asset.priceDetails.currentPrice)
      .map(asset => {
        const startAsset = dataSources.assetPricesAtStart.find(s => s.symbol === asset.symbol)
        if (startAsset && startAsset.priceDetails) {
          const returnPct = ((asset.priceDetails.currentPrice - startAsset.priceDetails.currentPrice) / startAsset.priceDetails.currentPrice) * 100
          return { ...asset, totalReturn: returnPct }
        }
        return asset
      })
      .filter(asset => asset.totalReturn !== undefined)
      .sort((a, b) => b.totalReturn - a.totalReturn)
      .slice(0, 10)

    summary += `ASSET PERFORMANCE ANALYSIS:
- ${dataSources.assetPrices.length} assets tracked
- Top performers: ${topPerformers.slice(0, 5).map(a => `${a.symbol} (+${a.totalReturn.toFixed(1)}%)`).join(', ')}
- Performance range: ${Math.min(...topPerformers.map(a => a.totalReturn)).toFixed(1)}% to ${Math.max(...topPerformers.map(a => a.totalReturn)).toFixed(1)}%

`
  }

  // Market Gainers Analysis
  if (dataSources.marketGainers) {
    const topGainers = dataSources.marketGainers
      .filter(stock => stock.changePercent && stock.changePercent.raw)
      .sort((a, b) => b.changePercent.raw - a.changePercent.raw)
      .slice(0, 5)

    summary += `MARKET GAINERS ANALYSIS:
- ${dataSources.marketGainers.length} top gaining stocks tracked
- Top gainers: ${topGainers.map(s => `${s.symbol} (+${s.changePercent.raw.toFixed(1)}%)`).join(', ')}

`
  }

  // News Sentiment Analysis
  const newsSources = []
  if (dataSources.newsData) newsSources.push(`${dataSources.newsData.length} general news articles`)
  if (dataSources.cryptoNews) newsSources.push(`${dataSources.cryptoNews.length} crypto news articles`)
  if (dataSources.entrepreneurNews) newsSources.push(`${dataSources.entrepreneurNews.length} entrepreneur articles`)
  if (dataSources.financeNews) newsSources.push(`${dataSources.financeNews.length} finance articles`)

  summary += `NEWS & SENTIMENT DATA:
- ${newsSources.join(', ')}

`

  // Portfolio Analysis
  if (dataSources.portfolioCurrent && dataSources.portfolioStart) {
    const portfolioPerformance = dataSources.portfolioCurrent
      .map(current => {
        const start = dataSources.portfolioStart.find(s => s.symbol === current.symbol)
        if (start && current.priceDetails && start.priceDetails) {
          const returnPct = ((current.priceDetails.currentPrice - start.priceDetails.currentPrice) / start.priceDetails.currentPrice) * 100
          return { symbol: current.symbol, return: returnPct }
        }
        return null
      })
      .filter(p => p !== null)

    const avgReturn = portfolioPerformance.reduce((sum, p) => sum + p.return, 0) / portfolioPerformance.length

    summary += `PORTFOLIO PERFORMANCE:
- ${portfolioPerformance.length} portfolio assets tracked
- Average return: ${avgReturn.toFixed(2)}%
- Best performer: ${portfolioPerformance.sort((a, b) => b.return - a.return)[0]?.symbol} (+${portfolioPerformance.sort((a, b) => b.return - a.return)[0]?.return.toFixed(1)}%)

`
  }

  // Top Performers Analysis
  if (dataSources.topPerformers) {
    const topPerformers = dataSources.topPerformers.slice(0, 5)
    summary += `TOP PERFORMERS ANALYSIS:
- ${dataSources.topPerformers.length} top performing assets tracked
- Top 5 performers: ${topPerformers.map(p => `${p.symbol} (+${p.percentChange?.toFixed(1)}%)`).join(', ')}
- Performance range: ${Math.min(...dataSources.topPerformers.map(p => p.percentChange)).toFixed(1)}% to ${Math.max(...dataSources.topPerformers.map(p => p.percentChange)).toFixed(1)}%

`
  }

  // Top 50% Asset Performers Analysis
  if (dataSources.top50PercentAssetPerformers) {
    const topAssetPerformers = dataSources.top50PercentAssetPerformers.slice(0, 5)
    summary += `TOP 50% ASSET PERFORMERS:
- ${dataSources.top50PercentAssetPerformers.length} top 50% asset performers tracked
- Top 5 asset performers: ${topAssetPerformers.map(p => `${p.symbol} (+${p.percentChange?.toFixed(1)}%)`).join(', ')}
- Average performance: ${(dataSources.top50PercentAssetPerformers.reduce((sum, p) => sum + p.percentChange, 0) / dataSources.top50PercentAssetPerformers.length).toFixed(1)}%

`
  }

  // Top 50% Portfolio Performers Analysis
  if (dataSources.top50PercentPortfolioPerformers) {
    const topPortfolioPerformers = dataSources.top50PercentPortfolioPerformers.slice(0, 5)
    summary += `TOP 50% PORTFOLIO PERFORMERS:
- ${dataSources.top50PercentPortfolioPerformers.length} top 50% portfolio performers tracked
- Top 5 portfolio performers: ${topPortfolioPerformers.map(p => `${p.symbol} (+${p.percentChange?.toFixed(1)}%)`).join(', ')}
- Average performance: ${(dataSources.top50PercentPortfolioPerformers.reduce((sum, p) => sum + p.percentChange, 0) / dataSources.top50PercentPortfolioPerformers.length).toFixed(1)}%

`
  }

  return summary
}

/**
 * Create data summary for response
 */
function createDataSummary(dataSources) {
  return {
    totalDataPoints: dataSources.metadata.totalDataPoints,
    dataTypes: dataSources.metadata.dataTypes,
    assetCount: dataSources.assetPrices?.length || 0,
    newsCount: (dataSources.newsData?.length || 0) +
               (dataSources.cryptoNews?.length || 0) +
               (dataSources.entrepreneurNews?.length || 0) +
               (dataSources.financeNews?.length || 0),
    gainersCount: dataSources.marketGainers?.length || 0,
    portfolioCount: dataSources.portfolioCurrent?.length || 0,
    topPerformersCount: dataSources.topPerformers?.length || 0,
    top50PercentAssetPerformersCount: dataSources.top50PercentAssetPerformers?.length || 0,
    top50PercentPortfolioPerformersCount: dataSources.top50PercentPortfolioPerformers?.length || 0,
    lastUpdated: dataSources.metadata.lastUpdated
  }
}

/**
 * Parse comprehensive analysis response
 */
function parseComprehensiveAnalysisResponse(responseText) {
  try {
    // Extract JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }

    // Fallback parsing
    return {
      executiveSummary: responseText.substring(0, 200) + '...',
      detailedAnalysis: responseText,
      keyInsights: [],
      investmentOpportunities: [],
      marketTrends: [],
      riskFactors: [],
      sentimentAnalysis: 'Unable to parse sentiment analysis',
      recommendations: [],
      dataHighlights: [],
      confidence: 70
    }
  } catch (error) {
    console.error('Error parsing comprehensive analysis response:', error.message)
    return {
      executiveSummary: 'Analysis completed but parsing failed',
      detailedAnalysis: responseText,
      keyInsights: [],
      investmentOpportunities: [],
      marketTrends: [],
      riskFactors: [],
      sentimentAnalysis: 'Unable to parse sentiment analysis',
      recommendations: [],
      dataHighlights: [],
      confidence: 50
    }
  }
}

/**
 * Perform stock prediction with comprehensive data context
 */
async function performStockPrediction(symbol, priceData, allData, timeframe) {
  try {
    const prompt = createStockPredictionPrompt(symbol, priceData, allData, timeframe)

    const response = await axios.post(`${OPENAI_BASE_URL}/chat/completions`, {
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an expert financial analyst specializing in speculative growth investing. You analyze stocks using comprehensive market data, news sentiment, and technical indicators to provide accurate price predictions with clear reasoning.`
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.2,
      max_tokens: 1000
    }, {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    })

    const predictionText = response.data.choices[0].message.content
    return parsePredictionResponse(predictionText)

  } catch (error) {
    console.error('OpenAI API error for stock prediction:', error.message)
    return generateFallbackPrediction(symbol, priceData, timeframe)
  }
}

/**
 * Create stock prediction prompt with comprehensive context
 */
function createStockPredictionPrompt(symbol, priceData, allData, timeframe) {
  // Find asset in our data
  const assetData = allData.assetPrices?.find(asset => asset.symbol === symbol)
  const startData = allData.assetPricesAtStart?.find(asset => asset.symbol === symbol)

  // Calculate historical performance
  let historicalReturn = 0
  if (assetData && startData && assetData.priceDetails && startData.priceDetails) {
    historicalReturn = ((assetData.priceDetails.currentPrice - startData.priceDetails.currentPrice) / startData.priceDetails.currentPrice) * 100
  }

  // Find in market gainers
  const gainerData = allData.marketGainers?.find(stock => stock.symbol === symbol)

  // Find in top performers
  const topPerformerData = allData.topPerformers?.find(performer => performer.symbol === symbol)
  const top50AssetPerformerData = allData.top50PercentAssetPerformers?.find(performer => performer.symbol === symbol)
  const top50PortfolioPerformerData = allData.top50PercentPortfolioPerformers?.find(performer => performer.symbol === symbol)

  // Get relevant news
  const relevantNews = []
  if (allData.newsData) {
    relevantNews.push(...allData.newsData.filter(news =>
      news.title?.toLowerCase().includes(symbol.toLowerCase()) ||
      news.title?.toLowerCase().includes(assetData?.company?.toLowerCase() || '')
    ).slice(0, 3))
  }

  return `Analyze ${symbol} stock and provide a ${timeframe} price prediction using comprehensive market data:

CURRENT STOCK DATA:
- Symbol: ${symbol}
- Company: ${assetData?.company || 'Unknown'}
- Current Price: $${priceData.currentPrice}
- Price Change Today: ${priceData.percentChange?.toFixed(2) || 0}%
- Volume: ${priceData.volume || 'N/A'}
- Notes: ${assetData?.notes || 'No notes available'}

HISTORICAL PERFORMANCE:
- Total Return Since Inception: ${historicalReturn.toFixed(2)}%
- Current Price: $${assetData?.priceDetails?.currentPrice || priceData.currentPrice}
- Starting Price: $${startData?.priceDetails?.currentPrice || 'N/A'}

MARKET CONTEXT:
${gainerData ? `- Market Gainer: +${gainerData.changePercent?.raw?.toFixed(2) || 0}% today` : '- Not in top gainers'}
${topPerformerData ? `- Top Performer: +${topPerformerData.percentChange?.toFixed(2) || 0}% overall` : '- Not in top performers'}
${top50AssetPerformerData ? `- Top 50% Asset Performer: +${top50AssetPerformerData.percentChange?.toFixed(2) || 0}%` : '- Not in top 50% asset performers'}
${top50PortfolioPerformerData ? `- Top 50% Portfolio Performer: +${top50PortfolioPerformerData.percentChange?.toFixed(2) || 0}%` : '- Not in top 50% portfolio performers'}
- Market Sentiment: ${allData.newsData?.length || 0} news articles analyzed

RELEVANT NEWS:
${relevantNews.map(news => `- ${news.title} (${news.date})`).join('\n') || '- No specific news found'}

Please provide a detailed analysis and prediction in JSON format:
{
  "predictedPrice": number,
  "priceChangePercent": number,
  "confidence": number (0-100),
  "reasoning": "Detailed explanation of the prediction",
  "keyFactors": ["factor1", "factor2", "factor3"],
  "riskFactors": ["risk1", "risk2"],
  "recommendation": "buy|hold|sell",
  "upsidePotential": "percentage range",
  "downsideRisk": "percentage range"
}

Consider:
1. Historical performance and trends
2. Current market sentiment and news
3. Technical indicators and price action
4. Market position and momentum
5. Risk-reward ratio for speculative investing`
}

/**
 * Parse prediction response from OpenAI
 */
function parsePredictionResponse(responseText) {
  try {
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }

    return {
      predictedPrice: 0,
      priceChangePercent: 0,
      confidence: 0,
      reasoning: 'Unable to parse AI response',
      keyFactors: [],
      riskFactors: [],
      recommendation: 'hold',
      upsidePotential: '0-5%',
      downsideRisk: '0-5%'
    }
  } catch (error) {
    console.error('Error parsing prediction response:', error.message)
    return {
      predictedPrice: 0,
      priceChangePercent: 0,
      confidence: 0,
      reasoning: 'Error parsing prediction',
      keyFactors: [],
      riskFactors: [],
      recommendation: 'hold',
      upsidePotential: '0-5%',
      downsideRisk: '0-5%'
    }
  }
}

/**
 * Generate fallback prediction when AI fails
 */
function generateFallbackPrediction(symbol, priceData, timeframe) {
  const currentPrice = priceData.currentPrice
  let priceChangePercent = 0
  let confidence = 30

  // Simple rule-based prediction
  if (priceData.percentChange > 5) priceChangePercent = 2
  else if (priceData.percentChange < -5) priceChangePercent = -2
  else priceChangePercent = 0

  // Timeframe adjustment
  if (timeframe === '30d') priceChangePercent *= 2
  else if (timeframe === '90d') priceChangePercent *= 3

  const predictedPrice = currentPrice * (1 + priceChangePercent / 100)

  return {
    predictedPrice: Math.round(predictedPrice * 100) / 100,
    priceChangePercent: Math.round(priceChangePercent * 100) / 100,
    confidence,
    reasoning: 'Fallback prediction based on recent price action',
    keyFactors: ['Recent price action'],
    riskFactors: ['Limited data', 'Rule-based approach'],
    recommendation: priceChangePercent > 2 ? 'buy' : priceChangePercent < -2 ? 'sell' : 'hold',
    upsidePotential: '2-5%',
    downsideRisk: '2-5%'
  }
}

/**
 * Calculate prediction confidence
 */
function calculatePredictionConfidence(prediction, allData) {
  let confidence = prediction.confidence || 0

  // Adjust confidence based on data availability
  if (allData.assetPrices?.length > 0) confidence += 10
  if (allData.newsData?.length > 0) confidence += 5
  if (allData.marketGainers?.length > 0) confidence += 5

  return Math.min(confidence, 95)
}

/**
 * Format prediction results
 */
function formatPredictionResults(prediction, currentPrice, timeframe) {
  const predictedPrice = prediction.predictedPrice
  const priceChange = predictedPrice - currentPrice
  const priceChangePercent = (priceChange / currentPrice) * 100

  return {
    currentPrice,
    predictedPrice,
    priceChange,
    priceChangePercent: Math.round(priceChangePercent * 100) / 100,
    timeframe,
    recommendation: prediction.recommendation,
    keyFactors: prediction.keyFactors || [],
    riskFactors: prediction.riskFactors || [],
    confidence: prediction.confidence || 0,
    upsidePotential: prediction.upsidePotential || '0-5%',
    downsideRisk: prediction.downsideRisk || '0-5%'
  }
}

/**
 * Generate predictions for multiple symbols
 */
export async function generateMultiplePredictions(symbols, options = {}) {
  const results = []

  for (const symbol of symbols) {
    const prediction = await generateAIPricePrediction(symbol, options)
    results.push(prediction)

    // Add delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 2000))
  }

  return results
}

/**
 * Get data source statistics
 */
export async function getDataSourceStats() {
  const allData = await loadAllDataSources()
  return {
    summary: allData.metadata,
    breakdown: {
      assetPrices: allData.assetPrices?.length || 0,
      newsArticles: (allData.newsData?.length || 0) +
                   (allData.cryptoNews?.length || 0) +
                   (allData.entrepreneurNews?.length || 0) +
                   (allData.financeNews?.length || 0),
      marketGainers: allData.marketGainers?.length || 0,
      portfolioAssets: allData.portfolioCurrent?.length || 0,
      topPerformers: allData.topPerformers?.length || 0,
      top50PercentAssetPerformers: allData.top50PercentAssetPerformers?.length || 0,
      top50PercentPortfolioPerformers: allData.top50PercentPortfolioPerformers?.length || 0
    }
  }
}

/**
 * Test the comprehensive analysis service
 */
export async function testComprehensiveAnalysis() {
  try {
    const testQuery = "What are the best speculative growth opportunities in the current market?"
    const result = await generateComprehensiveAnalysis(testQuery)
    console.log('Comprehensive analysis test result:', result)
    return result
  } catch (error) {
    console.error('Comprehensive analysis test failed:', error.message)
    return null
  }
}
