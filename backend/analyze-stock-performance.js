#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

/**
 * Reusable script to analyze stock performance by comparing price data between two time periods
 * and identify the top 50% performers
 */

class StockPerformanceAnalyzer {
  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
  }

  /**
   * Load and parse JSON data from file
   * @param {string} filePath - Path to the JSON file
   * @returns {Array} Parsed JSON data
   */
  loadJsonData(filePath) {
    try {
      const fullPath = path.join(this.dataDir, filePath);
      const data = fs.readFileSync(fullPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error(`Error loading ${filePath}:`, error.message);
      return [];
    }
  }

  /**
   * Calculate performance metrics for each stock
   * @param {Array} startData - Initial price data
   * @param {Array} currentData - Current price data
   * @returns {Array} Stocks with performance metrics
   */
  calculatePerformance(startData, currentData) {
    const performanceData = [];

    // Create a map of current data for efficient lookup
    const currentDataMap = new Map();
    currentData.forEach(stock => {
      currentDataMap.set(stock.symbol, stock);
    });

    startData.forEach(startStock => {
      const currentStock = currentDataMap.get(startStock.symbol);

      if (currentStock &&
          startStock.priceDetails &&
          currentStock.priceDetails &&
          startStock.priceDetails.currentPrice &&
          currentStock.priceDetails.currentPrice) {

        const startPrice = startStock.priceDetails.currentPrice;
        const currentPrice = currentStock.priceDetails.currentPrice;
        const priceChange = currentPrice - startPrice;
        const percentChange = ((currentPrice - startPrice) / startPrice) * 100;

        performanceData.push({
          symbol: startStock.symbol,
          company: startStock.company,
          notes: startStock.notes,
          startPrice: startPrice,
          currentPrice: currentPrice,
          priceChange: priceChange,
          percentChange: percentChange,
          startDate: startStock.priceDetails.lastUpdated,
          currentDate: currentStock.priceDetails.lastUpdated
        });
      }
    });

    return performanceData;
  }

  /**
   * Get top 50% performers based on percentage change
   * @param {Array} performanceData - Array of stocks with performance metrics
   * @returns {Array} Top 50% performing stocks
   */
  getTopPerformers(performanceData) {
    // Sort by percentage change in descending order
    const sortedData = performanceData.sort((a, b) => b.percentChange - a.percentChange);

    // Get top 50%
    const top50Percent = Math.ceil(sortedData.length / 2);
    return sortedData.slice(0, top50Percent);
  }

  /**
   * Save data to JSON file
   * @param {Array} data - Data to save
   * @param {string} filename - Output filename
   */
  saveToJson(data, filename) {
    try {
      const outputPath = path.join(this.dataDir, filename);
      fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
      console.log(`✅ Saved ${data.length} records to ${filename}`);
    } catch (error) {
      console.error(`Error saving ${filename}:`, error.message);
    }
  }

  /**
   * Analyze performance for a specific dataset pair
   * @param {string} startFile - Starting price data filename
   * @param {string} currentFile - Current price data filename
   * @param {string} outputFile - Output filename for top performers
   */
  analyzeDataset(startFile, currentFile, outputFile) {
    console.log(`\n📊 Analyzing ${startFile} vs ${currentFile}...`);

    const startData = this.loadJsonData(startFile);
    const currentData = this.loadJsonData(currentFile);

    if (startData.length === 0 || currentData.length === 0) {
      console.error(`❌ Failed to load data for ${startFile} or ${currentFile}`);
      return;
    }

    console.log(`📈 Loaded ${startData.length} starting records and ${currentData.length} current records`);

    const performanceData = this.calculatePerformance(startData, currentData);
    console.log(`🔍 Calculated performance for ${performanceData.length} matching stocks`);

    const topPerformers = this.getTopPerformers(performanceData);
    console.log(`🏆 Top ${topPerformers.length} performers (top 50%)`);

    // Display top 10 performers
    console.log('\n🥇 Top 10 Performers:');
    topPerformers.slice(0, 10).forEach((stock, index) => {
      const changeSymbol = stock.percentChange >= 0 ? '📈' : '📉';
      console.log(`${index + 1}. ${stock.symbol} (${stock.company}) ${changeSymbol} ${stock.percentChange.toFixed(2)}%`);
    });

    // Save results
    this.saveToJson(topPerformers, outputFile);

    // Calculate and display summary statistics
    const totalStocks = performanceData.length;
    const positivePerformers = performanceData.filter(stock => stock.percentChange > 0).length;
    const negativePerformers = performanceData.filter(stock => stock.percentChange < 0).length;
    const avgPerformance = performanceData.reduce((sum, stock) => sum + stock.percentChange, 0) / totalStocks;

    console.log(`\n📊 Summary Statistics:`);
    console.log(`   Total stocks analyzed: ${totalStocks}`);
    console.log(`   Positive performers: ${positivePerformers} (${((positivePerformers/totalStocks)*100).toFixed(1)}%)`);
    console.log(`   Negative performers: ${negativePerformers} (${((negativePerformers/totalStocks)*100).toFixed(1)}%)`);
    console.log(`   Average performance: ${avgPerformance.toFixed(2)}%`);
    console.log(`   Best performer: ${topPerformers[0]?.symbol} (${topPerformers[0]?.percentChange.toFixed(2)}%)`);
    console.log(`   Worst performer: ${performanceData[performanceData.length-1]?.symbol} (${performanceData[performanceData.length-1]?.percentChange.toFixed(2)}%)`);
  }

  /**
   * Combine top performers from both datasets, removing duplicates by symbol
   * @param {string} assetFile - Asset performers filename
   * @param {string} portfolioFile - Portfolio performers filename
   * @param {string} outputFile - Combined output filename
   */
  combineTopPerformers(assetFile, portfolioFile, outputFile) {
    console.log(`\n🔗 Combining top performers from ${assetFile} and ${portfolioFile}...`);

    const assetPerformers = this.loadJsonData(assetFile);
    const portfolioPerformers = this.loadJsonData(portfolioFile);

    if (assetPerformers.length === 0 || portfolioPerformers.length === 0) {
      console.error(`❌ Failed to load data for ${assetFile} or ${portfolioFile}`);
      return;
    }

    console.log(`📊 Loaded ${assetPerformers.length} asset performers and ${portfolioPerformers.length} portfolio performers`);

    // Create a map to track unique performers by symbol
    const combinedMap = new Map();

    // Add asset performers first (they have priority)
    assetPerformers.forEach(performer => {
      combinedMap.set(performer.symbol, {
        ...performer,
        source: 'asset'
      });
    });

    // Add portfolio performers, but only if they don't already exist
    let duplicatesFound = 0;
    portfolioPerformers.forEach(performer => {
      if (combinedMap.has(performer.symbol)) {
        // Update existing entry to include portfolio data
        const existing = combinedMap.get(performer.symbol);
        combinedMap.set(performer.symbol, {
          ...existing,
          portfolioData: performer,
          source: 'both'
        });
        duplicatesFound++;
      } else {
        combinedMap.set(performer.symbol, {
          ...performer,
          source: 'portfolio'
        });
      }
    });

    // Convert map back to array and sort by percentage change
    const combinedPerformers = Array.from(combinedMap.values())
      .sort((a, b) => b.percentChange - a.percentChange);

    console.log(`🔍 Combined ${combinedPerformers.length} unique performers (${duplicatesFound} duplicates removed)`);
    console.log(`📈 Asset-only performers: ${combinedPerformers.filter(p => p.source === 'asset').length}`);
    console.log(`📈 Portfolio-only performers: ${combinedPerformers.filter(p => p.source === 'portfolio').length}`);
    console.log(`📈 Both datasets: ${combinedPerformers.filter(p => p.source === 'both').length}`);

    // Display top 10 combined performers
    console.log('\n🥇 Top 10 Combined Performers:');
    combinedPerformers.slice(0, 10).forEach((stock, index) => {
      const changeSymbol = stock.percentChange >= 0 ? '📈' : '📉';
      const sourceIndicator = stock.source === 'both' ? '🔗' : stock.source === 'asset' ? '🏢' : '💼';
      console.log(`${index + 1}. ${stock.symbol} (${stock.company}) ${changeSymbol} ${stock.percentChange.toFixed(2)}% ${sourceIndicator}`);
    });

    // Save combined results
    this.saveToJson(combinedPerformers, outputFile);

    // Calculate and display summary statistics
    const totalStocks = combinedPerformers.length;
    const positivePerformers = combinedPerformers.filter(stock => stock.percentChange > 0).length;
    const negativePerformers = combinedPerformers.filter(stock => stock.percentChange < 0).length;
    const avgPerformance = combinedPerformers.reduce((sum, stock) => sum + stock.percentChange, 0) / totalStocks;

    console.log(`\n📊 Combined Summary Statistics:`);
    console.log(`   Total unique performers: ${totalStocks}`);
    console.log(`   Positive performers: ${positivePerformers} (${((positivePerformers/totalStocks)*100).toFixed(1)}%)`);
    console.log(`   Negative performers: ${negativePerformers} (${((negativePerformers/totalStocks)*100).toFixed(1)}%)`);
    console.log(`   Average performance: ${avgPerformance.toFixed(2)}%`);
    console.log(`   Best performer: ${combinedPerformers[0]?.symbol} (${combinedPerformers[0]?.percentChange.toFixed(2)}%)`);
    console.log(`   Worst performer: ${combinedPerformers[combinedPerformers.length-1]?.symbol} (${combinedPerformers[combinedPerformers.length-1]?.percentChange.toFixed(2)}%)`);
  }

  /**
   * Run the complete analysis for both asset and portfolio datasets
   */
  runAnalysis() {
    console.log('🚀 Starting Stock Performance Analysis...\n');

    // Analyze asset performance
    this.analyzeDataset(
      'asset_prices_at_start.json',
      'current_asset_prices.json',
      'top_50_percent_asset_performers.json'
    );

    // Analyze portfolio performance
    this.analyzeDataset(
      'portfolio_prices_at_start.json',
      'portfolio_current_prices.json',
      'top_50_percent_portfolio_performers.json'
    );

    // Combine top performers from both datasets
    this.combineTopPerformers(
      'top_50_percent_asset_performers.json',
      'top_50_percent_portfolio_performers.json',
      'top_performers.json'
    );

    console.log('\n✅ Analysis complete! Check the data directory for output files.');
  }
}

// Run the analysis if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const analyzer = new StockPerformanceAnalyzer();
  analyzer.runAnalysis();
}

export default StockPerformanceAnalyzer;
