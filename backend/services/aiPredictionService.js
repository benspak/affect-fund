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
    bottomPerformers: null,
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

    // Calculate bottom performers from top performers data
    if (dataSources.topPerformers && dataSources.topPerformers.length > 0) {
      const sortedPerformers = [...dataSources.topPerformers].sort((a, b) => a.percentChange - b.percentChange)
      dataSources.bottomPerformers = sortedPerformers.slice(0, 20) // Bottom 20 performers
      dataSources.metadata.totalDataPoints += dataSources.bottomPerformers.length
      dataSources.metadata.dataTypes.push('Bottom Performers')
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
      timeframe = 'current', // current, historical, trend
      userQuery = null
    } = options

    // Load all data sources
    const allData = await loadAllDataSources()

    // Generate AI analysis with user query context
    const analysis = await performComprehensiveAnalysis(query, allData, { ...options, userQuery })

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
        dataPoints: allData.metadata.totalDataPoints,
        responseStyle: analysis.responseStyle || 'fluid'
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
      confidenceThreshold = 0.6,
      userQuery = null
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

    // Generate AI prediction with comprehensive context and user query
    const prediction = await performStockPrediction(symbol, priceData, allData, timeframe, userQuery)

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
    const prompt = createAdaptiveComprehensiveAnalysisPrompt(query, dataSources, options)

    const response = await axios.post(`${OPENAI_BASE_URL}/chat/completions`, {
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are a conversational financial analyst who specializes in speculative growth investing AND shorting opportunities. You adapt your response style to match what the user is asking for. You can be:

- Technical and data-driven when they want detailed analysis
- Conversational and accessible when they want simple insights
- Bold and contrarian when they want unconventional takes
- Cautious and risk-focused when they want safety analysis
- Optimistic and opportunity-focused when they want growth ideas
- SHORTING-FOCUSED when they ask about shorting, selling, or worst performers

You always provide valuable insights backed by comprehensive market data, but you tailor your delivery to be most helpful for their specific question. You're not bound by rigid report formats - you communicate naturally while being thorough and accurate.

CRITICAL: When users ask about SHORTING, SELLING, or LOWEST PERFORMING stocks, prioritize:
- Bottom performers and declining stocks
- Shorting opportunities and contrarian strategies
- Risk factors and negative catalysts
- Stocks with poor fundamentals or declining trends

When analyzing market data, focus on:
1. Identifying both speculative growth opportunities AND potential shorting opportunities
2. Finding trends and patterns across different data sources (both positive and negative)
3. Providing specific, actionable investment recommendations (both long and short positions)
4. Assessing risk-reward ratios for each recommendation
5. Understanding market sentiment and momentum indicators
6. Highlighting bottom performers that may present shorting opportunities
7. Providing balanced analysis that doesn't overemphasize top performers
8. LEADING WITH SHORTING OPPORTUNITIES when users specifically ask about shorting`
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      top_p: 0.9,
      frequency_penalty: 0.1,
      presence_penalty: 0.1,
      max_tokens: 2500
    }, {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    })

    const analysisText = response.data.choices[0].message.content
    return parseFluidComprehensiveAnalysisResponse(analysisText, query)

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
function createAdaptiveComprehensiveAnalysisPrompt(query, dataSources, options) {
  const dataSummary = createDetailedDataSummary(dataSources)

  // Determine response style based on user query
  let responseStyle = "balanced"
  let focusAreas = []

  const queryLower = query.toLowerCase()

  if (queryLower.includes('simple') || queryLower.includes('quick') || queryLower.includes('brief')) {
    responseStyle = "concise"
  } else if (queryLower.includes('detailed') || queryLower.includes('thorough') || queryLower.includes('deep')) {
    responseStyle = "comprehensive"
  } else if (queryLower.includes('risky') || queryLower.includes('danger') || queryLower.includes('safe')) {
    responseStyle = "risk-focused"
  } else if (queryLower.includes('opportunity') || queryLower.includes('growth') || queryLower.includes('potential')) {
    responseStyle = "opportunity-focused"
  } else if (queryLower.includes('contrarian') || queryLower.includes('unconventional') || queryLower.includes('bold')) {
    responseStyle = "contrarian"
  } else if (queryLower.includes('short') || queryLower.includes('shorting') || queryLower.includes('decline') || queryLower.includes('worst') || queryLower.includes('lowest') || queryLower.includes('bottom') || (queryLower.includes('sell') && !queryLower.includes('buy'))) {
    responseStyle = "shorting-focused"
  }

  // Extract focus areas
  if (queryLower.includes('technical')) focusAreas.push('technical analysis')
  if (queryLower.includes('fundamental')) focusAreas.push('fundamental analysis')
  if (queryLower.includes('news') || queryLower.includes('sentiment')) focusAreas.push('market sentiment')
  if (queryLower.includes('momentum') || queryLower.includes('trend')) focusAreas.push('momentum analysis')
  if (queryLower.includes('risk')) focusAreas.push('risk assessment')
  if (queryLower.includes('crypto') || queryLower.includes('bitcoin')) focusAreas.push('cryptocurrency')
  if (queryLower.includes('stock') || queryLower.includes('equity')) focusAreas.push('equity markets')

  return `Analyze the following query using comprehensive market data:

USER QUERY: "${query}"

${dataSummary}

RESPONSE STYLE: ${responseStyle.toUpperCase()}
${focusAreas.length > 0 ? `FOCUS AREAS: ${focusAreas.join(', ')}` : ''}

Please provide a natural, conversational analysis that:
1. Directly addresses what the user is asking
2. Uses the appropriate tone and depth for their question
3. Highlights the most relevant insights from the comprehensive data
4. Provides specific, actionable recommendations (both long and short positions)
5. Includes concrete numbers, percentages, and examples
6. Identifies both growth opportunities AND potential shorting opportunities
7. Discusses bottom performers that may present shorting opportunities

IMPORTANT: If the user explicitly asks about SHORTING, SELLING, or LOWEST PERFORMING stocks, prioritize:
- Bottom performers and declining stocks
- Shorting opportunities and contrarian strategies
- Risk factors and negative catalysts
- Stocks with poor fundamentals or declining trends

STRUCTURE YOUR RESPONSE WITH CLEAR SECTIONS:
- Use ## for main section headers (e.g., "## Investment Opportunities", "## Shorting Opportunities", "## Bottom Performers", "## Market Analysis")
- Use ### for subsections (e.g., "### Top Growth Stocks", "### Worst Performers", "### Shorting Candidates")
- Use **bold text** for emphasis on key points
- Separate different topics into distinct paragraphs
- Use bullet points or numbered lists when appropriate

Be conversational but thorough. Structure your response with clear sections and paragraphs for better readability. Provide balanced analysis unless the user specifically asks about shorting.`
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
    const allPerformers = dataSources.assetPrices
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

    const topPerformers = allPerformers.slice(0, 10)
    const bottomPerformers = allPerformers.slice(-10).reverse()

    summary += `ASSET PERFORMANCE ANALYSIS:
- ${dataSources.assetPrices.length} assets tracked
- Top performers: ${topPerformers.slice(0, 5).map(a => `${a.symbol} (+${a.totalReturn.toFixed(1)}%)`).join(', ')}
- Bottom performers: ${bottomPerformers.slice(0, 5).map(a => `${a.symbol} (${a.totalReturn.toFixed(1)}%)`).join(', ')}
- Performance range: ${Math.min(...allPerformers.map(a => a.totalReturn)).toFixed(1)}% to ${Math.max(...allPerformers.map(a => a.totalReturn)).toFixed(1)}%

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
      .sort((a, b) => b.return - a.return)

    const avgReturn = portfolioPerformance.reduce((sum, p) => sum + p.return, 0) / portfolioPerformance.length
    const bestPerformer = portfolioPerformance[0]
    const worstPerformer = portfolioPerformance[portfolioPerformance.length - 1]

    summary += `PORTFOLIO PERFORMANCE:
- ${portfolioPerformance.length} portfolio assets tracked
- Average return: ${avgReturn.toFixed(2)}%
- Best performer: ${bestPerformer?.symbol} (+${bestPerformer?.return.toFixed(1)}%)
- Worst performer: ${worstPerformer?.symbol} (${worstPerformer?.return.toFixed(1)}%)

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

  // Bottom Performers Analysis
  if (dataSources.bottomPerformers) {
    const bottomPerformers = dataSources.bottomPerformers.slice(0, 5)
    summary += `BOTTOM PERFORMERS ANALYSIS (SHORTING OPPORTUNITIES):
- ${dataSources.bottomPerformers.length} bottom performing assets tracked
- Bottom 5 performers: ${bottomPerformers.map(p => `${p.symbol} (${p.percentChange?.toFixed(1)}%)`).join(', ')}
- Worst performer: ${dataSources.bottomPerformers[0]?.symbol} (${dataSources.bottomPerformers[0]?.percentChange?.toFixed(1)}%)
- These assets may present shorting opportunities for contrarian investors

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
    bottomPerformersCount: dataSources.bottomPerformers?.length || 0,
    lastUpdated: dataSources.metadata.lastUpdated
  }
}

/**
 * Parse and structure AI response text into user-friendly format
 */
function structureAIResponse(responseText) {
  try {
    // Split response into sections based on headers (##, ###, **, etc.)
    const sections = responseText.split(/(?=^#{1,6}\s|^\*\*[^*]+\*\*|^###|^##|^#)/m)
      .filter(section => section.trim().length > 0)

    const structuredSections = sections.map(section => {
      const trimmedSection = section.trim()

      // Extract section title
      const titleMatch = trimmedSection.match(/^(#{1,6}\s+.*?|\*\*.*?\*\*|###.*?|##.*?|#.*?)$/m)
      const title = titleMatch ? titleMatch[1].replace(/^#{1,6}\s+|\*\*/g, '').trim() : null

      // Extract content (everything after the title)
      const content = title ? trimmedSection.replace(/^(#{1,6}\s+.*?|\*\*.*?\*\*|###.*?|##.*?|#.*?)$/m, '').trim() : trimmedSection

      // Split content into paragraphs
      const paragraphs = content.split(/\n\s*\n/)
        .filter(para => para.trim().length > 0)
        .map(para => para.trim())

      return {
        title: title || 'Analysis',
        type: titleMatch ? (titleMatch[1].startsWith('#') ? 'section' : 'subsection') : 'paragraph',
        paragraphs: paragraphs,
        content: content
      }
    })

    return {
      sections: structuredSections,
      rawText: responseText,
      hasStructure: structuredSections.length > 1
    }
  } catch (error) {
    console.error('Error structuring AI response:', error.message)
    return {
      sections: [{
        title: 'Analysis',
        type: 'paragraph',
        paragraphs: [responseText.trim()],
        content: responseText.trim()
      }],
      rawText: responseText,
      hasStructure: false
    }
  }
}

/**
 * Parse comprehensive analysis response
 */
function parseFluidComprehensiveAnalysisResponse(responseText, query) {
  try {
    // Try to extract structured data if present
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    let structuredData = null

    if (jsonMatch) {
      try {
        structuredData = JSON.parse(jsonMatch[0])
        // If we have structured data, use it as base and enhance with conversational text
        return {
          ...structuredData,
          responseStyle: 'fluid',
          originalResponse: responseText.trim(),
          conversationalAnalysis: responseText.trim()
        }
      } catch (e) {
        // JSON parsing failed, continue with text parsing
      }
    }

    // Extract key information from conversational response
    const sentences = responseText.split(/[.!?]+/).filter(s => s.trim().length > 10)

    // Extract insights (sentences that contain analysis or insights)
    const insights = sentences.filter(s =>
      s.toLowerCase().includes('insight') ||
      s.toLowerCase().includes('analysis') ||
      s.toLowerCase().includes('trend') ||
      s.toLowerCase().includes('opportunity') ||
      s.toLowerCase().includes('pattern')
    ).slice(0, 5).map(s => s.trim())

    // Extract recommendations (sentences with action words)
    const recommendations = sentences.filter(s =>
      s.toLowerCase().includes('buy') ||
      s.toLowerCase().includes('sell') ||
      s.toLowerCase().includes('hold') ||
      s.toLowerCase().includes('recommend') ||
      s.toLowerCase().includes('suggest')
    ).slice(0, 3).map(s => s.trim())

    // Extract opportunities (sentences mentioning potential or upside)
    const opportunities = sentences.filter(s =>
      s.toLowerCase().includes('potential') ||
      s.toLowerCase().includes('upside') ||
      s.toLowerCase().includes('growth') ||
      s.toLowerCase().includes('opportunity')
    ).slice(0, 3).map(s => s.trim())

    // Extract risk factors
    const riskFactors = sentences.filter(s =>
      s.toLowerCase().includes('risk') ||
      s.toLowerCase().includes('concern') ||
      s.toLowerCase().includes('caution') ||
      s.toLowerCase().includes('danger')
    ).slice(0, 3).map(s => s.trim())

    // Extract market trends
    const marketTrends = sentences.filter(s =>
      s.toLowerCase().includes('trend') ||
      s.toLowerCase().includes('momentum') ||
      s.toLowerCase().includes('direction') ||
      s.toLowerCase().includes('moving')
    ).slice(0, 3).map(s => s.trim())

    // Extract confidence level
    const confidenceMatch = responseText.match(/confidence[:\s]*(\d+)/i)
    const confidence = confidenceMatch ? parseInt(confidenceMatch[1]) : 75

    // Create executive summary from first few sentences
    const executiveSummary = sentences.slice(0, 2).join('. ').trim()

    // Structure the detailed analysis
    const structuredAnalysis = structureAIResponse(responseText.trim())

    return {
      executiveSummary: executiveSummary || 'Analysis completed based on comprehensive market data',
      detailedAnalysis: structuredAnalysis.hasStructure ? structuredAnalysis : responseText.trim(),
      structuredAnalysis: structuredAnalysis,
      keyInsights: insights.length > 0 ? insights : ['Analysis based on current market conditions'],
      investmentOpportunities: opportunities.map((opp, index) => ({
        asset: `Opportunity ${index + 1}`,
        opportunity: opp,
        upsidePotential: '5-15%',
        riskLevel: 'medium',
        timeframe: 'medium term',
        reasoning: opp
      })),
      marketTrends: marketTrends.length > 0 ? marketTrends : ['Market analysis based on current data'],
      riskFactors: riskFactors.length > 0 ? riskFactors : ['General market volatility'],
      sentimentAnalysis: 'Analysis based on comprehensive market data and news sentiment',
      recommendations: recommendations.map((rec, index) => ({
        action: rec.toLowerCase().includes('buy') ? 'buy' :
                rec.toLowerCase().includes('sell') ? 'sell' : 'hold',
        asset: `Recommendation ${index + 1}`,
        reasoning: rec,
        confidence: confidence
      })),
      confidence: Math.min(Math.max(confidence, 0), 100),
      responseStyle: 'fluid',
      originalResponse: responseText.trim(),
      conversationalAnalysis: responseText.trim()
    }

  } catch (error) {
    console.error('Error parsing fluid comprehensive analysis response:', error.message)
    const structuredAnalysis = structureAIResponse(responseText.trim() || 'Unable to parse analysis response')
    return {
      executiveSummary: 'Analysis completed based on comprehensive market data',
      detailedAnalysis: structuredAnalysis.hasStructure ? structuredAnalysis : (responseText.trim() || 'Unable to parse analysis response'),
      structuredAnalysis: structuredAnalysis,
      keyInsights: ['Analysis based on current market conditions'],
      investmentOpportunities: [],
      marketTrends: ['Market analysis based on current data'],
      riskFactors: ['General market volatility'],
      sentimentAnalysis: 'Analysis based on comprehensive market data',
      recommendations: [],
      confidence: 50,
      responseStyle: 'fluid',
      originalResponse: responseText.trim(),
      conversationalAnalysis: responseText.trim()
    }
  }
}

/**
 * Perform stock prediction with comprehensive data context - Fluid and Adaptive
 */
async function performStockPrediction(symbol, priceData, allData, timeframe, userQuery = null) {
  try {
    const prompt = createAdaptiveStockPredictionPrompt(symbol, priceData, allData, timeframe, userQuery)

    const response = await axios.post(`${OPENAI_BASE_URL}/chat/completions`, {
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are a conversational financial analyst who specializes in speculative growth investing. You adapt your response style to match what the user is asking for. You can be:

- Technical and data-driven when they want detailed analysis
- Conversational and accessible when they want simple insights
- Bold and contrarian when they want unconventional takes
- Cautious and risk-focused when they want safety analysis
- Optimistic and opportunity-focused when they want growth ideas

You always provide valuable insights backed by comprehensive market data, but you tailor your delivery to be most helpful for their specific question. You're not bound by rigid report formats - you communicate naturally while being thorough and accurate.`
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      top_p: 0.9,
      frequency_penalty: 0.1,
      presence_penalty: 0.1,
      max_tokens: 1500
    }, {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    })

    const predictionText = response.data.choices[0].message.content
    return parseFluidPredictionResponse(predictionText, symbol, priceData, timeframe)

  } catch (error) {
    console.error('OpenAI API error for stock prediction:', error.message)
    return generateFallbackPrediction(symbol, priceData, timeframe)
  }
}

/**
 * Create adaptive stock prediction prompt that responds to user intent
 */
function createAdaptiveStockPredictionPrompt(symbol, priceData, allData, timeframe, userQuery = null) {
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

  // Determine response style based on user query
  let responseStyle = "balanced"
  let focusAreas = []

  if (userQuery) {
    const query = userQuery.toLowerCase()

    if (query.includes('simple') || query.includes('quick') || query.includes('brief')) {
      responseStyle = "concise"
    } else if (query.includes('detailed') || query.includes('thorough') || query.includes('deep')) {
      responseStyle = "comprehensive"
    } else if (query.includes('risky') || query.includes('danger') || query.includes('safe')) {
      responseStyle = "risk-focused"
    } else if (query.includes('opportunity') || query.includes('growth') || query.includes('potential')) {
      responseStyle = "opportunity-focused"
    } else if (query.includes('contrarian') || query.includes('unconventional') || query.includes('bold')) {
      responseStyle = "contrarian"
    }

    // Extract focus areas
    if (query.includes('technical')) focusAreas.push('technical analysis')
    if (query.includes('fundamental')) focusAreas.push('fundamental analysis')
    if (query.includes('news') || query.includes('sentiment')) focusAreas.push('market sentiment')
    if (query.includes('momentum') || query.includes('trend')) focusAreas.push('momentum analysis')
    if (query.includes('risk')) focusAreas.push('risk assessment')
  }

  return `Analyze ${symbol} and provide insights for the ${timeframe} timeframe.

${userQuery ? `USER'S SPECIFIC QUESTION: "${userQuery}"` : ''}

STOCK CONTEXT:
- Symbol: ${symbol} (${assetData?.company || 'Unknown'})
- Current Price: $${priceData.currentPrice}
- Today's Change: ${priceData.percentChange?.toFixed(2) || 0}%
- Historical Performance: ${historicalReturn.toFixed(2)}% since inception
- Volume: ${priceData.volume || 'N/A'}

MARKET POSITION:
${gainerData ? `✓ Currently a market gainer (+${gainerData.changePercent?.raw?.toFixed(2) || 0}% today)` : '○ Not in top gainers today'}
${topPerformerData ? `✓ Top performer (+${topPerformerData.percentChange?.toFixed(2) || 0}% overall)` : '○ Not in top performers'}
${top50AssetPerformerData ? `✓ Top 50% asset performer` : '○ Not in top 50% asset performers'}
${top50PortfolioPerformerData ? `✓ Top 50% portfolio performer` : '○ Not in top 50% portfolio performers'}
${historicalReturn < -10 ? `⚠️ Bottom performer (${historicalReturn.toFixed(2)}% overall) - potential shorting opportunity` : ''}

RECENT NEWS:
${relevantNews.length > 0 ? relevantNews.map(news => `• ${news.title}`).join('\n') : '• No specific recent news found'}

RESPONSE STYLE: ${responseStyle.toUpperCase()}
${focusAreas.length > 0 ? `FOCUS AREAS: ${focusAreas.join(', ')}` : ''}

Please provide a natural, conversational analysis that:
1. Directly addresses what the user is asking
2. Uses the appropriate tone and depth for their question
3. Includes specific price predictions and reasoning
4. Highlights the most relevant insights from the data
5. Provides actionable recommendations (both long and short positions)
6. Considers both upside potential and downside risks
7. Discusses shorting opportunities if the stock is a bottom performer

STRUCTURE YOUR RESPONSE WITH CLEAR SECTIONS:
- Use ## for main section headers (e.g., "## Price Prediction", "## Key Factors", "## Risk Assessment")
- Use ### for subsections (e.g., "### Technical Analysis", "### Market Position")
- Use **bold text** for emphasis on key points and specific numbers
- Separate different topics into distinct paragraphs
- Include specific price targets and percentages

Be conversational but thorough. Structure your response with clear sections and paragraphs for better readability. Include specific numbers, percentages, and concrete insights. Provide balanced analysis that considers both growth opportunities and potential shorting opportunities.`
}

/**
 * Parse fluid prediction response - handles both structured and conversational responses
 */
function parseFluidPredictionResponse(responseText, symbol, priceData, timeframe) {
  try {
    // Try to extract structured data if present
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    let structuredData = null

    if (jsonMatch) {
      try {
        structuredData = JSON.parse(jsonMatch[0])
      } catch (e) {
        // JSON parsing failed, continue with text parsing
      }
    }

    // Extract key information from the response text
    const predictedPriceMatch = responseText.match(/\$?(\d+\.?\d*)/g)
    const percentMatch = responseText.match(/(\d+\.?\d*)%/g)
    const confidenceMatch = responseText.match(/confidence[:\s]*(\d+)/i)
    const recommendationMatch = responseText.match(/(buy|sell|hold|strong buy|strong sell)/i)

    // Calculate predicted price if not explicitly stated
    let predictedPrice = priceData.currentPrice
    let priceChangePercent = 0

    if (predictedPriceMatch && predictedPriceMatch.length > 0) {
      const prices = predictedPriceMatch.map(p => parseFloat(p.replace('$', ''))).filter(p => p > 0)
      if (prices.length > 0) {
        predictedPrice = prices[0]
        priceChangePercent = ((predictedPrice - priceData.currentPrice) / priceData.currentPrice) * 100
      }
    }

    // Extract confidence
    let confidence = 70 // default
    if (confidenceMatch) {
      confidence = parseInt(confidenceMatch[1])
    } else if (percentMatch && percentMatch.length > 0) {
      // Use first percentage as confidence if no explicit confidence mentioned
      const percents = percentMatch.map(p => parseFloat(p.replace('%', '')))
      confidence = Math.min(Math.max(percents[0] || 70, 0), 100)
    }

    // Extract recommendation
    let recommendation = 'hold'
    if (recommendationMatch) {
      recommendation = recommendationMatch[1].toLowerCase()
    }

    // Extract key insights and factors
    const sentences = responseText.split(/[.!?]+/).filter(s => s.trim().length > 10)
    const keyFactors = sentences.slice(0, 3).map(s => s.trim())
    const riskFactors = sentences.filter(s =>
      s.toLowerCase().includes('risk') ||
      s.toLowerCase().includes('concern') ||
      s.toLowerCase().includes('caution')
    ).slice(0, 2).map(s => s.trim())

    // Structure the reasoning
    const structuredReasoning = structureAIResponse(responseText.trim())

    return {
      predictedPrice: Math.round(predictedPrice * 100) / 100,
      priceChangePercent: Math.round(priceChangePercent * 100) / 100,
      confidence: Math.min(Math.max(confidence, 0), 100),
      reasoning: structuredReasoning.hasStructure ? structuredReasoning : responseText.trim(),
      structuredReasoning: structuredReasoning,
      keyFactors: keyFactors.length > 0 ? keyFactors : ['Analysis based on current market data'],
      riskFactors: riskFactors.length > 0 ? riskFactors : ['Market volatility'],
      recommendation: recommendation,
      upsidePotential: `${Math.max(0, Math.round(priceChangePercent))}-${Math.max(5, Math.round(priceChangePercent + 10))}%`,
      downsideRisk: `${Math.min(0, Math.round(priceChangePercent - 5))}-${Math.min(0, Math.round(priceChangePercent))}%`,
      responseStyle: 'fluid',
      originalResponse: responseText.trim()
    }

  } catch (error) {
    console.error('Error parsing fluid prediction response:', error.message)
    const structuredReasoning = structureAIResponse(responseText.trim() || 'Unable to parse AI response')
    return {
      predictedPrice: priceData.currentPrice,
      priceChangePercent: 0,
      confidence: 50,
      reasoning: structuredReasoning.hasStructure ? structuredReasoning : (responseText.trim() || 'Unable to parse AI response'),
      structuredReasoning: structuredReasoning,
      keyFactors: ['Analysis based on current market data'],
      riskFactors: ['Market volatility'],
      recommendation: 'hold',
      upsidePotential: '0-5%',
      downsideRisk: '0-5%',
      responseStyle: 'fluid',
      originalResponse: responseText.trim()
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
      top50PercentPortfolioPerformers: allData.top50PercentPortfolioPerformers?.length || 0,
      bottomPerformers: allData.bottomPerformers?.length || 0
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
