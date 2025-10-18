import React, { useState, useEffect } from 'react'
import apiService from '../services/api'
import AuthWrapper from '../components/AuthWrapper'
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Card,
  CardBody,
  Badge,
  Divider,
  Icon,
  SimpleGrid,
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Spinner,
  Center,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  CircularProgress,
  CircularProgressLabel,
  useToast,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Textarea,
  List,
  ListItem,
  ListIcon
} from '@chakra-ui/react'
import {
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
  FaSearch,
  FaRobot,
  FaCheckCircle,
  FaTimesCircle,
  FaInfoCircle,
  FaCrown,
  FaLightbulb,
  FaDatabase,
  FaBrain
} from 'react-icons/fa'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'

function AIPredictions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSymbol, setSelectedSymbol] = useState('')
  const [timeframe, setTimeframe] = useState('7d')
  const [predictionData, setPredictionData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [portfolioAssets, setPortfolioAssets] = useState([])
  const [isVerifyingToken, setIsVerifyingToken] = useState(false)

  // Custom prompt states
  const [customPrompt, setCustomPrompt] = useState('')
  const [customAnalysis, setCustomAnalysis] = useState(null)
  const [customLoading, setCustomLoading] = useState(false)
  const [customError, setCustomError] = useState(null)
  const [activeTab, setActiveTab] = useState('predictions') // 'predictions' or 'custom'

  const [searchParams] = useSearchParams()
  const toast = useToast()

  useEffect(() => {
    // Check for authentication token in URL
    const token = searchParams.get('token')
    if (token) {
      handleTokenVerification(token)
    } else {
      // Load portfolio assets only if authenticated
      if (apiService.isAuthenticated()) {
        loadPortfolioAssets()
      }
    }
  }, [searchParams])

  const handleTokenVerification = async (token) => {
    setIsVerifyingToken(true)
    try {
      const result = await apiService.verifyToken(token)
      if (result.success) {
        toast({
          title: 'Welcome!',
          description: 'Successfully authenticated. You now have access to AI Predictions.',
          status: 'success',
          duration: 5000,
          isClosable: true,
        })

        // Clear the token from URL
        window.history.replaceState({}, document.title, window.location.pathname)

        // Refresh the authentication state in AuthWrapper
        if (window.refreshAuthState) {
          window.refreshAuthState()
        }

        // Also dispatch a custom event for same-window updates
        window.dispatchEvent(new CustomEvent('authUpdated'))

        // Load portfolio assets after authentication
        loadPortfolioAssets()
      }
    } catch (error) {
      console.error('Token verification failed:', error)
      toast({
        title: 'Authentication Failed',
        description: error.message || 'Invalid or expired token. Please request a new login link.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      })

      // Clear the token from URL
      window.history.replaceState({}, document.title, window.location.pathname)
    } finally {
      setIsVerifyingToken(false)
    }
  }

  const loadPortfolioAssets = async () => {
    try {
      const data = await apiService.getCurrentAssetPrices()
      setPortfolioAssets(data)
    } catch (error) {
      console.error('Error loading portfolio assets:', error)
    }
  }

  const generatePrediction = async (symbol) => {
    if (!symbol) return

    setLoading(true)
    setError(null)
    setPredictionData(null)

    try {
      const result = await apiService.generateAIPrediction(symbol, timeframe)
      setPredictionData(result)
    } catch (error) {
      console.error('AI prediction error:', error)
      setError('Failed to generate AI prediction. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    if (searchTerm.trim()) {
      setSelectedSymbol(searchTerm.trim().toUpperCase())
      generatePrediction(searchTerm.trim().toUpperCase())
    }
  }

  const handleSymbolSelect = (symbol) => {
    setSelectedSymbol(symbol)
    setSearchTerm(symbol)
    generatePrediction(symbol)
  }

  const generateCustomAnalysis = async () => {
    if (!customPrompt.trim()) return

    setCustomLoading(true)
    setCustomError(null)
    setCustomAnalysis(null)

    try {
      const result = await apiService.generateComprehensiveAnalysis(customPrompt.trim(), {
        includeDataSummary: true,
        analysisDepth: 'comprehensive',
        timeframe: 'current'
      })

      if (result.success) {
        setCustomAnalysis(result)
        toast({
          title: 'Analysis Complete',
          description: 'Comprehensive financial analysis generated successfully',
          status: 'success',
          duration: 3000,
          isClosable: true,
        })
      } else {
        setCustomError(result.error || 'Failed to generate analysis')
      }
    } catch (error) {
      console.error('Comprehensive analysis error:', error)
      setCustomError('Failed to generate comprehensive analysis. Please try again.')
    } finally {
      setCustomLoading(false)
    }
  }

  const getRecommendationIcon = (recommendation) => {
    switch (recommendation) {
      case 'buy': return FaCheckCircle
      case 'sell': return FaTimesCircle
      default: return FaInfoCircle
    }
  }

  const getRecommendationColor = (recommendation) => {
    switch (recommendation) {
      case 'buy': return 'green.400'
      case 'sell': return 'red.400'
      default: return 'gray.400'
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <AuthWrapper>
      <Box minH="100vh" bg="#191414" position="relative">
        {/* Token Verification Loading Overlay */}
        {isVerifyingToken && (
          <Box
            position="fixed"
            top={0}
            left={0}
            right={0}
            bottom={0}
            bg="rgba(0, 0, 0, 0.8)"
            zIndex={9999}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <VStack spacing={4} bg="#1a1a1a" p={8} borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <Spinner size="xl" color="#1DB954" thickness="4px" />
              <Text color="white" fontSize="lg" fontWeight="bold">
                Verifying Authentication...
              </Text>
              <Text color="gray.300" fontSize="sm" textAlign="center">
                Please wait while we verify your access token
              </Text>
            </VStack>
          </Box>
        )}
        {/* Back to Home Button */}
        <Box bg="#121212" borderBottom="1px solid" borderColor="#2a2a2a" py={2}>
          <Container maxW="7xl">
            <Flex justify="flex-end">
              <Button
                variant="outline"
                size="sm"
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as={RouterLink}
                to="/"
              >
                Back to Home
              </Button>
            </Flex>
          </Container>
        </Box>

      {/* Hero Section */}
      <Container maxW="7xl" py={12}>
        <VStack spacing={6} textAlign="center">
          <VStack spacing={4}>
            <HStack spacing={3}>
              <Icon as={FaCrown} color="#FFD700" boxSize={8} />
              <Heading
                as="h1"
                size="3xl"
                bgGradient="linear(to-r, #FFD700, #FFA500)"
                bgClip="text"
                fontWeight="bold"
              >
                AI Price Predictions
              </Heading>
            </HStack>
            <Text fontSize="xl" color="gray.300" maxW="3xl">
              Free AI-powered price predictions combining technical analysis and market data
            </Text>
            <Badge
              colorScheme="green"
              variant="solid"
              px={4}
              py={2}
              borderRadius="full"
              fontSize="md"
            >
              <Icon as={FaRobot} mr={2} />
              FREE AI PREDICTIONS
            </Badge>
          </VStack>
        </VStack>
      </Container>

      {/* Main Content with Tabs */}
      <Container maxW="7xl" pb={8}>
        <Tabs
          index={activeTab === 'predictions' ? 0 : 1}
          onChange={(index) => setActiveTab(index === 0 ? 'predictions' : 'custom')}
          colorScheme="green"
          variant="enclosed"
        >
          <TabList borderColor="#2a2a2a">
            <Tab
              color="gray.400"
              _selected={{ color: "#1DB954", borderColor: "#1DB954" }}
              borderColor="#2a2a2a"
            >
              <Icon as={FaChartLine} mr={2} />
              Stock Predictions
            </Tab>
            <Tab
              color="gray.400"
              _selected={{ color: "#1DB954", borderColor: "#1DB954" }}
              borderColor="#2a2a2a"
            >
              <Icon as={FaBrain} mr={2} />
              Comprehensive Analysis
            </Tab>
          </TabList>

          <TabPanels>
            {/* Stock Predictions Tab */}
            <TabPanel px={0} py={6}>
              <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
                <CardBody p={6}>
                  <VStack spacing={4}>
                    <HStack spacing={4} w="full">
                      <InputGroup maxW="300px">
                        <InputLeftElement pointerEvents="none">
                          <Icon as={FaSearch} color="gray.400" />
                        </InputLeftElement>
                        <Input
                          placeholder="Enter stock symbol..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          bg="#121212"
                          borderColor="#2a2a2a"
                          color="white"
                          _placeholder={{ color: 'gray.400' }}
                          _hover={{ borderColor: '#1DB954' }}
                          _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        />
                      </InputGroup>

                      <Select
                        maxW="150px"
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                        bg="#121212"
                        borderColor="#2a2a2a"
                        color="white"
                        _hover={{ borderColor: '#1DB954' }}
                        _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                      >
                        <option value="7d">7 Days</option>
                        <option value="30d">30 Days</option>
                        <option value="90d">90 Days</option>
                      </Select>

                      <Button
                        onClick={handleSearch}
                        bg="#1DB954"
                        color="white"
                        _hover={{ bg: "#1ed760" }}
                        _active={{ bg: "#1aa34a" }}
                        isLoading={loading}
                        loadingText="Analyzing..."
                        leftIcon={<FaRobot />}
                      >
                        Generate Prediction
                      </Button>
                    </HStack>

                    {/* Quick Symbol Selection */}
                    <Box w="full">
                      <Text color="gray.400" fontSize="sm" mb={2}>Quick Select:</Text>
                      <HStack spacing={2} flexWrap="wrap">
                        {['NVDA', 'AAPL', 'MSFT', 'GOOGL', 'META', 'TSLA', 'AMZN', 'TSM'].map(symbol => (
                          <Button
                            key={symbol}
                            size="sm"
                            variant="outline"
                            borderColor="#2a2a2a"
                            color="gray.400"
                            _hover={{ borderColor: '#1DB954', color: '#1DB954' }}
                            onClick={() => handleSymbolSelect(symbol)}
                          >
                            {symbol}
                          </Button>
                        ))}
                      </HStack>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>
            </TabPanel>

            {/* Custom Data Analysis Tab */}
            <TabPanel px={0} py={6}>
              <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
                <CardBody p={6}>
                  <VStack spacing={6}>
                    <VStack spacing={4} w="full" align="start">
                      <HStack spacing={3}>
                        <Icon as={FaDatabase} color="#1DB954" boxSize={5} />
                        <Heading size="md" color="white">Comprehensive Financial Analysis</Heading>
                      </HStack>
                      <Text color="gray.400" fontSize="sm">
                        Ask questions about our comprehensive dataset including asset prices, news articles, market data, and portfolio performance.
                      </Text>
                    </VStack>

                    <VStack spacing={4} w="full">
                      <Textarea
                        placeholder="Enter your custom prompt... (e.g., 'What are the top performing assets in our portfolio?' or 'What trends do you see in the crypto news?')"
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        bg="#121212"
                        borderColor="#2a2a2a"
                        color="white"
                        _placeholder={{ color: 'gray.400' }}
                        _hover={{ borderColor: '#1DB954' }}
                        _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                        rows={4}
                        resize="vertical"
                        maxLength={1000}
                      />
                      <Text color="gray.500" fontSize="xs" alignSelf="flex-end">
                        {customPrompt.length}/1000 characters
                      </Text>
                    </VStack>

                    <Button
                      onClick={generateCustomAnalysis}
                      bg="#1DB954"
                      color="white"
                      _hover={{ bg: "#1ed760" }}
                      _active={{ bg: "#1aa34a" }}
                      isLoading={customLoading}
                      loadingText="Analyzing..."
                      leftIcon={<FaBrain />}
                      isDisabled={!customPrompt.trim()}
                      w="full"
                      size="lg"
                    >
                      Analyze Data
                    </Button>

                    {/* Example Prompts */}
                    <Box w="full">
                      <Text color="gray.400" fontSize="sm" mb={3}>Example Prompts:</Text>
                      <VStack spacing={2} align="start" w="full">
                        {[
                          "What are the top performing assets in our portfolio?",
                          "What trends do you see in the crypto news?",
                          "Which stocks are gaining the most today?",
                          "What are the main themes in entrepreneur articles?",
                          "How is our portfolio performing compared to the market?"
                        ].map((example, index) => (
                          <Button
                            key={index}
                            size="sm"
                            variant="ghost"
                            color="gray.400"
                            _hover={{ color: '#1DB954', bg: 'rgba(29, 185, 84, 0.1)' }}
                            onClick={() => setCustomPrompt(example)}
                            textAlign="left"
                            justifyContent="flex-start"
                            h="auto"
                            py={2}
                            px={3}
                            fontSize="sm"
                            lineHeight="1.4"
                          >
                            {example}
                          </Button>
                        ))}
                      </VStack>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Container>

      {/* Results Section */}
      <Container maxW="7xl" pb={20}>
        {loading && (
          <Center py={20}>
            <VStack spacing={4}>
              <Spinner size="xl" color="#1DB954" thickness="4px" />
              <Text color="gray.300" fontSize="lg">Generating AI prediction...</Text>
            </VStack>
          </Center>
        )}

        {error && (
          <Alert status="error" borderRadius="lg" mb={6}>
            <AlertIcon />
            <AlertTitle>Prediction Error!</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {predictionData && !loading && (
          <VStack spacing={8} align="stretch">
            {/* Main Prediction Card */}
            <Card
              bg="linear-gradient(135deg, #1a1a1a 0%, #0d4d2b 100%)"
              borderRadius="2xl"
              border="2px solid"
              borderColor="#1DB954"
              boxShadow="0 8px 32px rgba(29, 185, 84, 0.3)"
            >
              <CardBody p={8}>
                <VStack spacing={6} align="stretch">
                  {/* Header */}
                  <Flex justify="space-between" align="center" flexWrap="wrap" gap={4}>
                    <VStack align="start" spacing={2}>
                      <HStack spacing={3}>
                        <Icon as={FaRobot} color="#1DB954" boxSize={6} />
                        <Heading size="lg" color="white">
                          {predictionData.symbol} AI Prediction
                        </Heading>
                      </HStack>
                      <Text color="gray.400" fontSize="sm">
                        Timeframe: {predictionData.prediction?.timeframe || timeframe} •
                        Last updated: {formatDate(predictionData.dataSources?.lastUpdated)}
                      </Text>
                    </VStack>
                    <Badge
                      colorScheme={predictionData.prediction?.recommendation === 'buy' ? 'green' :
                                   predictionData.prediction?.recommendation === 'sell' ? 'red' : 'gray'}
                      variant="solid"
                      px={4}
                      py={2}
                      borderRadius="full"
                      fontSize="md"
                    >
                      {predictionData.prediction?.recommendation?.toUpperCase() || 'HOLD'}
                    </Badge>
                  </Flex>

                  <Divider borderColor="whiteAlpha.300" />

                  {/* Price Prediction */}
                  <VStack spacing={4}>
                    <Text color="gray.300" fontSize="lg" fontWeight="bold" textAlign="center">
                      Price Prediction
                    </Text>
                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} w="full">
                      <VStack spacing={2}>
                        <Text color="gray.400" fontSize="sm">Current Price</Text>
                        <Text fontSize="2xl" fontWeight="bold" color="white">
                          {formatCurrency(predictionData.prediction?.currentPrice || 0)}
                        </Text>
                      </VStack>
                      <VStack spacing={2}>
                        <Text color="gray.400" fontSize="sm">Predicted Price</Text>
                        <Text fontSize="2xl" fontWeight="bold" color="#1DB954">
                          {formatCurrency(predictionData.prediction?.predictedPrice || 0)}
                        </Text>
                      </VStack>
                      <VStack spacing={2}>
                        <Text color="gray.400" fontSize="sm">Expected Change</Text>
                        <HStack spacing={1}>
                          <Icon
                            as={predictionData.prediction?.priceChangePercent >= 0 ? FaArrowUp : FaArrowDown}
                            color={predictionData.prediction?.priceChangePercent >= 0 ? 'green.400' : 'red.400'}
                            boxSize={4}
                          />
                          <Text
                            fontSize="2xl"
                            fontWeight="bold"
                            color={predictionData.prediction?.priceChangePercent >= 0 ? 'green.400' : 'red.400'}
                          >
                            {predictionData.prediction?.priceChangePercent >= 0 ? '+' : ''}
                            {predictionData.prediction?.priceChangePercent?.toFixed(2) || 0}%
                          </Text>
                        </HStack>
                      </VStack>
                    </SimpleGrid>
                  </VStack>

                  <Divider borderColor="whiteAlpha.300" />

                  {/* Confidence Score */}
                  <VStack spacing={4}>
                    <Text color="gray.300" fontSize="lg" fontWeight="bold" textAlign="center">
                      Prediction Confidence
                    </Text>
                    <HStack spacing={6}>
                      <CircularProgress
                        value={predictionData.confidence}
                        size="120px"
                        color={predictionData.confidence > 70 ? 'green.400' :
                               predictionData.confidence > 50 ? 'yellow.400' : 'red.400'}
                        thickness="8px"
                      >
                        <CircularProgressLabel color="white" fontSize="lg" fontWeight="bold">
                          {predictionData.confidence}%
                        </CircularProgressLabel>
                      </CircularProgress>
                      <VStack align="start" spacing={2}>
                        <Text color="gray.400" fontSize="sm">
                          Confidence Level: {predictionData.confidence > 70 ? 'High' :
                                           predictionData.confidence > 50 ? 'Medium' : 'Low'}
                        </Text>
                        <Text color="gray.400" fontSize="sm">
                          Technical Score: {predictionData.dataSources?.technicalScore || 0}/100
                        </Text>
                        <Text color="gray.400" fontSize="sm">
                          Technical Score: {predictionData.dataSources?.technicalScore || 0}/100
                        </Text>
                      </VStack>
                    </HStack>
                  </VStack>

                  <Divider borderColor="whiteAlpha.300" />

                  {/* Key Factors */}
                  <Box
                    bg="rgba(255, 255, 255, 0.05)"
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor="whiteAlpha.200"
                  >
                    <HStack spacing={2} mb={3}>
                      <Icon as={FaChartLine} color="#1DB954" boxSize={4} />
                      <Text color="gray.300" fontWeight="bold">Key Factors</Text>
                    </HStack>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                      <Box>
                        <Text color="green.400" fontSize="sm" fontWeight="bold" mb={2}>Positive Factors:</Text>
                        <VStack align="start" spacing={1}>
                          {predictionData.prediction?.keyFactors?.map((factor, index) => (
                            <Text key={index} color="gray.300" fontSize="sm">• {factor}</Text>
                          ))}
                        </VStack>
                      </Box>
                      <Box>
                        <Text color="red.400" fontSize="sm" fontWeight="bold" mb={2}>Risk Factors:</Text>
                        <VStack align="start" spacing={1}>
                          {predictionData.prediction?.riskFactors?.map((factor, index) => (
                            <Text key={index} color="gray.300" fontSize="sm">• {factor}</Text>
                          ))}
                        </VStack>
                      </Box>
                    </SimpleGrid>
                  </Box>

                  {/* Recommendation */}
                  <Box
                    bg={predictionData.prediction?.recommendation === 'buy' ? 'rgba(72, 187, 120, 0.1)' :
                        predictionData.prediction?.recommendation === 'sell' ? 'rgba(245, 101, 101, 0.1)' :
                        'rgba(255, 255, 255, 0.05)'}
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor={predictionData.prediction?.recommendation === 'buy' ? 'green.700' :
                                 predictionData.prediction?.recommendation === 'sell' ? 'red.700' : 'whiteAlpha.200'}
                  >
                    <HStack spacing={3} mb={3}>
                      <Icon
                        as={getRecommendationIcon(predictionData.prediction?.recommendation)}
                        color={getRecommendationColor(predictionData.prediction?.recommendation)}
                        boxSize={5}
                      />
                      <Text color="gray.300" fontWeight="bold">
                        AI Recommendation: {predictionData.prediction?.recommendation?.toUpperCase() || 'HOLD'}
                      </Text>
                    </HStack>
                    <Text color="gray.300" fontSize="sm" lineHeight="1.6">
                      {predictionData.reasoning}
                    </Text>
                  </Box>
                </VStack>
              </CardBody>
            </Card>
          </VStack>
        )}

        {/* Custom Analysis Results */}
        {activeTab === 'custom' && (
          <>
            {customLoading && (
              <Center py={20}>
                <VStack spacing={4}>
                  <Spinner size="xl" color="#1DB954" thickness="4px" />
                  <Text color="gray.300" fontSize="lg">Analyzing data with AI...</Text>
                </VStack>
              </Center>
            )}

            {customError && (
              <Alert status="error" borderRadius="lg" mb={6}>
                <AlertIcon />
                <AlertTitle>Analysis Error!</AlertTitle>
                <AlertDescription>{customError}</AlertDescription>
              </Alert>
            )}

            {customAnalysis && !customLoading && (
              <VStack spacing={8} align="stretch">
                {/* Main Analysis Card */}
                <Card
                  bg="linear-gradient(135deg, #1a1a1a 0%, #0d4d2b 100%)"
                  borderRadius="2xl"
                  border="2px solid"
                  borderColor="#1DB954"
                  boxShadow="0 8px 32px rgba(29, 185, 84, 0.3)"
                >
                  <CardBody p={8}>
                    <VStack spacing={6} align="stretch">
                      {/* Header */}
                      <Flex justify="space-between" align="center" flexWrap="wrap" gap={4}>
                        <VStack align="start" spacing={2}>
                          <HStack spacing={3}>
                            <Icon as={FaBrain} color="#1DB954" boxSize={6} />
                            <Heading size="lg" color="white">
                              Comprehensive Financial Analysis
                            </Heading>
                          </HStack>
                          <Text color="gray.400" fontSize="sm">
                            Data Sources: {customAnalysis.dataSummary?.dataTypes?.join(', ')} •
                            Total Points: {customAnalysis.dataSummary?.totalDataPoints} •
                            Confidence: {customAnalysis.analysis?.confidence || 0}%
                          </Text>
                        </VStack>
                        <Badge
                          colorScheme="green"
                          variant="solid"
                          px={4}
                          py={2}
                          borderRadius="full"
                          fontSize="md"
                        >
                          <Icon as={FaDatabase} mr={2} />
                          AI ANALYSIS
                        </Badge>
                      </Flex>

                      <Divider borderColor="whiteAlpha.300" />

                      {/* Analysis Content */}
                      <VStack spacing={6} align="stretch">
                        {/* Executive Summary */}
                        {customAnalysis.analysis?.executiveSummary && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaCrown} color="#FFD700" boxSize={4} />
                              <Text color="gray.300" fontSize="lg" fontWeight="bold">Executive Summary</Text>
                            </HStack>
                            <Text color="gray.300" fontSize="md" lineHeight="1.6">
                              {customAnalysis.analysis.executiveSummary}
                            </Text>
                          </Box>
                        )}

                        {/* Detailed Analysis */}
                        {customAnalysis.analysis?.detailedAnalysis && (
                          <Box>
                            <Text color="gray.300" fontSize="lg" fontWeight="bold" mb={4}>
                              Detailed Analysis
                            </Text>
                            <Text color="gray.300" fontSize="md" lineHeight="1.6">
                              {customAnalysis.analysis.detailedAnalysis}
                            </Text>
                          </Box>
                        )}

                        {/* Investment Opportunities */}
                        {customAnalysis.analysis?.investmentOpportunities?.length > 0 && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaLightbulb} color="#FFD700" boxSize={4} />
                              <Text color="gray.300" fontWeight="bold">Investment Opportunities</Text>
                            </HStack>
                            <VStack spacing={3} align="stretch">
                              {customAnalysis.analysis.investmentOpportunities.map((opp, index) => (
                                <Card key={index} bg="#0d1117" border="1px solid" borderColor="#2a2a2a">
                                  <CardBody p={4}>
                                    <VStack spacing={2} align="stretch">
                                      <HStack justify="space-between">
                                        <Text color="white" fontWeight="bold">{opp.asset}</Text>
                                        <Badge colorScheme={opp.riskLevel === 'low' ? 'green' : opp.riskLevel === 'medium' ? 'yellow' : 'red'}>
                                          {opp.riskLevel} risk
                                        </Badge>
                                      </HStack>
                                      <Text color="gray.300" fontSize="sm">{opp.opportunity}</Text>
                                      <HStack justify="space-between">
                                        <Text color="green.400" fontSize="sm">Upside: {opp.upsidePotential}</Text>
                                        <Text color="blue.400" fontSize="sm">{opp.timeframe}</Text>
                                      </HStack>
                                      <Text color="gray.400" fontSize="xs">{opp.reasoning}</Text>
                                    </VStack>
                                  </CardBody>
                                </Card>
                              ))}
                            </VStack>
                          </Box>
                        )}

                        {/* Key Insights */}
                        {customAnalysis.analysis?.keyInsights?.length > 0 && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaLightbulb} color="#FFD700" boxSize={4} />
                              <Text color="gray.300" fontWeight="bold">Key Insights</Text>
                            </HStack>
                            <List spacing={2}>
                              {customAnalysis.analysis.keyInsights.map((insight, index) => (
                                <ListItem key={index} color="gray.300" fontSize="sm">
                                  <ListIcon as={FaCheckCircle} color="green.400" />
                                  {insight}
                                </ListItem>
                              ))}
                            </List>
                          </Box>
                        )}

                        {/* Market Trends */}
                        {customAnalysis.analysis?.marketTrends?.length > 0 && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaChartLine} color="blue.400" boxSize={4} />
                              <Text color="gray.300" fontWeight="bold">Market Trends</Text>
                            </HStack>
                            <List spacing={2}>
                              {customAnalysis.analysis.marketTrends.map((trend, index) => (
                                <ListItem key={index} color="gray.300" fontSize="sm">
                                  <ListIcon as={FaArrowUp} color="blue.400" />
                                  {trend}
                                </ListItem>
                              ))}
                            </List>
                          </Box>
                        )}

                        {/* Sentiment Analysis */}
                        {customAnalysis.analysis?.sentimentAnalysis && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaDatabase} color="#1DB954" boxSize={4} />
                              <Text color="gray.300" fontWeight="bold">Market Sentiment</Text>
                            </HStack>
                            <Text color="gray.300" fontSize="sm" lineHeight="1.6">
                              {customAnalysis.analysis.sentimentAnalysis}
                            </Text>
                          </Box>
                        )}

                        {/* Recommendations */}
                        {customAnalysis.analysis?.recommendations?.length > 0 && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaCheckCircle} color="green.400" boxSize={4} />
                              <Text color="gray.300" fontWeight="bold">Recommendations</Text>
                            </HStack>
                            <VStack spacing={2} align="stretch">
                              {customAnalysis.analysis.recommendations.map((rec, index) => (
                                <HStack key={index} spacing={3} p={3} bg="#0d1117" borderRadius="md">
                                  <Badge colorScheme={rec.action === 'buy' ? 'green' : rec.action === 'sell' ? 'red' : 'gray'}>
                                    {rec.action.toUpperCase()}
                                  </Badge>
                                  <Text color="white" fontWeight="bold" flex={1}>{rec.asset}</Text>
                                  <Text color="gray.300" fontSize="sm">{rec.reasoning}</Text>
                                  <Text color="blue.400" fontSize="sm">{rec.confidence}%</Text>
                                </HStack>
                              ))}
                            </VStack>
                          </Box>
                        )}

                        {/* Data Highlights */}
                        {customAnalysis.analysis?.dataHighlights?.length > 0 && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaDatabase} color="#1DB954" boxSize={4} />
                              <Text color="gray.300" fontWeight="bold">Data Highlights</Text>
                            </HStack>
                            <List spacing={2}>
                              {customAnalysis.analysis.dataHighlights.map((highlight, index) => (
                                <ListItem key={index} color="gray.300" fontSize="sm">
                                  <ListIcon as={FaInfoCircle} color="blue.400" />
                                  {highlight}
                                </ListItem>
                              ))}
                            </List>
                          </Box>
                        )}

                        {/* Opportunities */}
                        {customAnalysis.analysis?.opportunities?.length > 0 && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaLightbulb} color="yellow.400" boxSize={4} />
                              <Text color="gray.300" fontWeight="bold">Opportunities</Text>
                            </HStack>
                            <List spacing={2}>
                              {customAnalysis.analysis.opportunities.map((opp, index) => (
                                <ListItem key={index} color="gray.300" fontSize="sm">
                                  <ListIcon as={FaCheckCircle} color="yellow.400" />
                                  {opp}
                                </ListItem>
                              ))}
                            </List>
                          </Box>
                        )}

                        {/* Risks */}
                        {customAnalysis.analysis?.risks?.length > 0 && (
                          <Box>
                            <HStack spacing={2} mb={3}>
                              <Icon as={FaTimesCircle} color="red.400" boxSize={4} />
                              <Text color="gray.300" fontWeight="bold">Risks</Text>
                            </HStack>
                            <List spacing={2}>
                              {customAnalysis.analysis.risks.map((risk, index) => (
                                <ListItem key={index} color="gray.300" fontSize="sm">
                                  <ListIcon as={FaTimesCircle} color="red.400" />
                                  {risk}
                                </ListItem>
                              ))}
                            </List>
                          </Box>
                        )}
                      </VStack>
                    </VStack>
                  </CardBody>
                </Card>
              </VStack>
            )}

            {/* Custom Analysis Instructions */}
            {!customAnalysis && !customLoading && !customError && (
              <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
                <CardBody p={8}>
                  <VStack spacing={4} textAlign="center">
                    <Icon as={FaBrain} color="#1DB954" boxSize={12} />
                    <Heading size="md" color="white">Comprehensive Financial Analysis</Heading>
                    <Text color="gray.300" maxW="2xl">
                      Ask questions about our comprehensive dataset including asset prices, news articles,
                      market data, and portfolio performance. Our AI will analyze all available data sources
                      to provide speculative growth investment insights, identify opportunities, assess risks,
                      and make data-driven recommendations for high-potential investments.
                    </Text>
                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} w="full" mt={6}>
                      <VStack spacing={2}>
                        <Icon as={FaDatabase} color="blue.400" boxSize={8} />
                        <Text color="blue.400" fontWeight="bold">Asset Prices</Text>
                        <Text color="gray.400" fontSize="sm" textAlign="center">
                          Current prices and performance data
                        </Text>
                      </VStack>
                      <VStack spacing={2}>
                        <Icon as={FaChartLine} color="green.400" boxSize={8} />
                        <Text color="green.400" fontWeight="bold">News Analysis</Text>
                        <Text color="gray.400" fontSize="sm" textAlign="center">
                          Crypto, finance, and entrepreneur news
                        </Text>
                      </VStack>
                      <VStack spacing={2}>
                        <Icon as={FaBrain} color="purple.400" boxSize={8} />
                        <Text color="purple.400" fontWeight="bold">AI Insights</Text>
                        <Text color="gray.400" fontSize="sm" textAlign="center">
                          Comprehensive data analysis
                        </Text>
                      </VStack>
                    </SimpleGrid>
                  </VStack>
                </CardBody>
              </Card>
            )}
          </>
        )}

        {/* Stock Prediction Instructions */}
        {activeTab === 'predictions' && !predictionData && !loading && !error && (
          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody p={8}>
              <VStack spacing={4} textAlign="center">
                <Icon as={FaRobot} color="#1DB954" boxSize={12} />
                <Heading size="md" color="white">AI-Powered Price Predictions</Heading>
                <Text color="gray.300" maxW="2xl">
                  Our advanced AI combines technical analysis from market data, price patterns, and
                  market indicators to generate accurate price predictions. The AI
                  considers multiple factors including trading volume, price trends,
                  and historical patterns to provide comprehensive investment insights.
                </Text>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} w="full" mt={6}>
                  <VStack spacing={2}>
                    <Icon as={FaChartLine} color="blue.400" boxSize={8} />
                    <Text color="purple.400" fontWeight="bold">Technical Analysis</Text>
                    <Text color="gray.400" fontSize="sm" textAlign="center">
                      Analyzes price patterns and indicators
                    </Text>
                  </VStack>
                  <VStack spacing={2}>
                    <Icon as={FaChartLine} color="green.400" boxSize={8} />
                    <Text color="green.400" fontWeight="bold">Price Patterns</Text>
                    <Text color="gray.400" fontSize="sm" textAlign="center">
                      Examines price trends and volume
                    </Text>
                  </VStack>
                  <VStack spacing={2}>
                    <Icon as={FaRobot} color="purple.400" boxSize={8} />
                    <Text color="purple.400" fontWeight="bold">AI Integration</Text>
                    <Text color="gray.400" fontSize="sm" textAlign="center">
                      Combines all factors for predictions
                    </Text>
                  </VStack>
                </SimpleGrid>
              </VStack>
            </CardBody>
          </Card>
        )}
      </Container>

      {/* Footer */}
      <Box bg="#121212" py={8} borderTop="1px solid" borderColor="#2a2a2a">
        <Container maxW="7xl">
          <VStack spacing={4}>
            <Text color="gray.400" textAlign="center" fontSize="sm">
              © 2025 Affect.fund. All rights reserved.
            </Text>
            <Text fontSize="xs" color="gray.500" textAlign="center" maxW="2xl">
              AI predictions are for informational purposes only. Not investment advice.
              Past performance does not guarantee future results.
            </Text>
          </VStack>
        </Container>
      </Box>
      </Box>
    </AuthWrapper>
  )
}

export default AIPredictions
