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
  InputRightElement,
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
  ListIcon,
  Progress,
  Skeleton,
  SkeletonText,
  Tooltip,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Code,
  Kbd,
  useColorModeValue,
  IconButton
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
  FaBrain,
  FaKeyboard,
  FaHistory,
  FaStar,
  FaDownload,
  FaRedo,
  FaExclamationTriangle,
  FaClock,
  FaCog,
  FaExpand,
  FaCompress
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

  // Enhanced UX states
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingStage, setLoadingStage] = useState('')
  const [predictionHistory, setPredictionHistory] = useState([])
  const [favoriteSymbols, setFavoriteSymbols] = useState([])
  const [retryCount, setRetryCount] = useState(0)
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [lastAnalysisTime, setLastAnalysisTime] = useState(null)
  const [autoRefresh, setAutoRefresh] = useState(false)
  const [refreshInterval, setRefreshInterval] = useState(null)
  const [notifications, setNotifications] = useState([])

  // Modal states
  const { isOpen: isKeyboardModalOpen, onOpen: onKeyboardModalOpen, onClose: onKeyboardModalClose } = useDisclosure()
  const { isOpen: isHistoryModalOpen, onOpen: onHistoryModalOpen, onClose: onHistoryModalClose } = useDisclosure()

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

    // Load saved data from localStorage
    loadSavedData()

    // Add keyboard event listeners
    const handleKeyDown = (event) => {
      // Ctrl/Cmd + K for search focus
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault()
        document.getElementById('search-input')?.focus()
      }
      // Ctrl/Cmd + Enter for quick prediction
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault()
        if (searchTerm.trim()) {
          handleSearch()
        }
      }
      // Escape to clear search
      if (event.key === 'Escape') {
        setSearchTerm('')
        setPredictionData(null)
        setError(null)
      }
      // ? for keyboard shortcuts help
      if (event.key === '?' && !event.target.matches('input, textarea')) {
        event.preventDefault()
        onKeyboardModalOpen()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      // Cleanup auto-refresh interval
      if (refreshInterval) {
        clearInterval(refreshInterval)
      }
    }
  }, [searchParams, searchTerm, onKeyboardModalOpen, refreshInterval])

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

  // Enhanced UX helper functions
  const loadSavedData = () => {
    try {
      const savedHistory = localStorage.getItem('predictionHistory')
      const savedFavorites = localStorage.getItem('favoriteSymbols')

      if (savedHistory) {
        setPredictionHistory(JSON.parse(savedHistory))
      }
      if (savedFavorites) {
        setFavoriteSymbols(JSON.parse(savedFavorites))
      }
    } catch (error) {
      console.error('Error loading saved data:', error)
    }
  }

  const savePredictionToHistory = (prediction) => {
    const historyEntry = {
      symbol: prediction.symbol,
      timestamp: new Date().toISOString(),
      prediction: prediction.prediction,
      confidence: prediction.confidence
    }

    const newHistory = [historyEntry, ...predictionHistory.slice(0, 9)] // Keep last 10
    setPredictionHistory(newHistory)
    localStorage.setItem('predictionHistory', JSON.stringify(newHistory))
  }

  const toggleFavorite = (symbol) => {
    const newFavorites = favoriteSymbols.includes(symbol)
      ? favoriteSymbols.filter(s => s !== symbol)
      : [...favoriteSymbols, symbol]

    setFavoriteSymbols(newFavorites)
    localStorage.setItem('favoriteSymbols', JSON.stringify(newFavorites))

    toast({
      title: favoriteSymbols.includes(symbol) ? 'Removed from favorites' : 'Added to favorites',
      description: `${symbol} ${favoriteSymbols.includes(symbol) ? 'removed from' : 'added to'} your favorites`,
      status: 'success',
      duration: 2000,
      isClosable: true,
    })
  }

  const simulateLoadingProgress = () => {
    setLoadingProgress(0)
    setLoadingStage('Initializing AI analysis...')

    const stages = [
      { progress: 20, stage: 'Fetching market data...' },
      { progress: 40, stage: 'Analyzing price patterns...' },
      { progress: 60, stage: 'Processing news sentiment...' },
      { progress: 80, stage: 'Generating prediction...' },
      { progress: 100, stage: 'Finalizing results...' }
    ]

    stages.forEach(({ progress, stage }, index) => {
      setTimeout(() => {
        setLoadingProgress(progress)
        setLoadingStage(stage)
      }, index * 800)
    })
  }

  const exportPrediction = (prediction) => {
    const exportData = {
      symbol: prediction.symbol,
      timestamp: new Date().toISOString(),
      timeframe: prediction.prediction?.timeframe || timeframe,
      currentPrice: prediction.prediction?.currentPrice,
      predictedPrice: prediction.prediction?.predictedPrice,
      priceChangePercent: prediction.prediction?.priceChangePercent,
      recommendation: prediction.prediction?.recommendation,
      confidence: prediction.confidence,
      keyFactors: prediction.prediction?.keyFactors || [],
      riskFactors: prediction.prediction?.riskFactors || [],
      reasoning: prediction.reasoning
    }

    const dataStr = JSON.stringify(exportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement('a')
    link.href = url
    link.download = `${prediction.symbol}_prediction_${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    toast({
      title: 'Export Complete',
      description: `Prediction data for ${prediction.symbol} exported successfully`,
      status: 'success',
      duration: 3000,
      isClosable: true,
    })
  }

  // Real-time updates and notifications
  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...notification
    }
    setNotifications(prev => [newNotification, ...prev.slice(0, 4)]) // Keep last 5

    toast({
      title: notification.title,
      description: notification.description,
      status: notification.status || 'info',
      duration: notification.duration || 5000,
      isClosable: true,
    })
  }

  const startAutoRefresh = () => {
    if (refreshInterval) {
      clearInterval(refreshInterval)
    }

    const interval = setInterval(() => {
      if (selectedSymbol && !loading) {
        addNotification({
          title: 'Auto-Refreshing Prediction',
          description: `Updating ${selectedSymbol} prediction...`,
          status: 'info',
          duration: 2000
        })
        generatePrediction(selectedSymbol)
      }
    }, 300000) // 5 minutes

    setRefreshInterval(interval)
    setAutoRefresh(true)

    addNotification({
      title: 'Auto-Refresh Enabled',
      description: 'Predictions will update every 5 minutes',
      status: 'success',
      duration: 3000
    })
  }

  const stopAutoRefresh = () => {
    if (refreshInterval) {
      clearInterval(refreshInterval)
      setRefreshInterval(null)
    }
    setAutoRefresh(false)

    addNotification({
      title: 'Auto-Refresh Disabled',
      description: 'Manual refresh required',
      status: 'warning',
      duration: 3000
    })
  }

  const checkForUpdates = async () => {
    try {
      // Check if there are any new market data updates
      const stats = await apiService.getDataSourceStats()
      const lastUpdate = stats.summary?.lastUpdated

      if (lastUpdate && lastAnalysisTime && new Date(lastUpdate) > new Date(lastAnalysisTime)) {
        addNotification({
          title: 'New Market Data Available',
          description: 'Fresh data detected. Consider refreshing your prediction.',
          status: 'info',
          duration: 8000
        })
      }
    } catch (error) {
      console.error('Error checking for updates:', error)
    }
  }

  const generatePrediction = async (symbol, retryAttempt = 0) => {
    if (!symbol) return

    setLoading(true)
    setError(null)
    setPredictionData(null)
    setRetryCount(retryAttempt)

    // Start loading progress simulation
    simulateLoadingProgress()

    try {
      const result = await apiService.generateAIPrediction(symbol, timeframe)

      if (result.error) {
        throw new Error(result.error)
      }

      setPredictionData(result)
      savePredictionToHistory(result)
      setLastAnalysisTime(new Date().toISOString())

      toast({
        title: 'Prediction Complete',
        description: `AI analysis for ${symbol} completed successfully`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      })

    } catch (error) {
      console.error('AI prediction error:', error)

      // Enhanced error handling with retry option
      if (retryAttempt < 2) {
        toast({
          title: 'Retrying...',
          description: `Attempt ${retryAttempt + 1} failed, retrying...`,
          status: 'warning',
          duration: 2000,
          isClosable: true,
        })

        setTimeout(() => {
          generatePrediction(symbol, retryAttempt + 1)
        }, 2000)
      } else {
        setError({
          message: 'Failed to generate AI prediction after multiple attempts.',
          details: error.message,
          canRetry: true,
          symbol: symbol
        })

        toast({
          title: 'Prediction Failed',
          description: 'Unable to generate prediction. Click retry to try again.',
          status: 'error',
          duration: 5000,
          isClosable: true,
        })
      }
    } finally {
      setLoading(false)
      setLoadingProgress(0)
      setLoadingStage('')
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

  const generateCustomAnalysis = async (retryAttempt = 0) => {
    if (!customPrompt.trim()) return

    setCustomLoading(true)
    setCustomError(null)
    setCustomAnalysis(null)
    setRetryCount(retryAttempt)

    // Start loading progress simulation
    simulateLoadingProgress()

    try {
      const result = await apiService.generateComprehensiveAnalysis(customPrompt.trim(), {
        includeDataSummary: true,
        analysisDepth: 'comprehensive',
        timeframe: 'current'
      })

      if (result.success) {
        setCustomAnalysis(result)
        setLastAnalysisTime(new Date().toISOString())

        toast({
          title: 'Analysis Complete',
          description: 'Comprehensive financial analysis generated successfully',
          status: 'success',
          duration: 3000,
          isClosable: true,
        })
      } else {
        throw new Error(result.error || 'Failed to generate analysis')
      }
    } catch (error) {
      console.error('Comprehensive analysis error:', error)

      // Enhanced error handling with retry option
      if (retryAttempt < 2) {
        toast({
          title: 'Retrying Analysis...',
          description: `Attempt ${retryAttempt + 1} failed, retrying...`,
          status: 'warning',
          duration: 2000,
          isClosable: true,
        })

        setTimeout(() => {
          generateCustomAnalysis(retryAttempt + 1)
        }, 2000)
      } else {
        setCustomError({
          message: 'Failed to generate comprehensive analysis after multiple attempts.',
          details: error.message,
          canRetry: true,
          query: customPrompt.trim()
        })

        toast({
          title: 'Analysis Failed',
          description: 'Unable to generate analysis. Click retry to try again.',
          status: 'error',
          duration: 5000,
          isClosable: true,
        })
      }
    } finally {
      setCustomLoading(false)
      setLoadingProgress(0)
      setLoadingStage('')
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

  // Helper function to render structured analysis
  const renderStructuredAnalysis = (analysis) => {
    if (!analysis) return null

    // If it's a structured object with sections
    if (analysis.hasStructure && analysis.sections) {
      return (
        <VStack spacing={6} align="stretch">
          {analysis.sections.map((section, index) => (
            <Box key={index}>
              {/* Section Title */}
              {section.title && section.title !== 'Analysis' && (
                <Heading
                  size={section.type === 'section' ? 'md' : 'sm'}
                  color="white"
                  mb={3}
                  fontWeight="bold"
                >
                  {section.title}
                </Heading>
              )}

              {/* Section Paragraphs */}
              {section.paragraphs.map((paragraph, pIndex) => (
                <Text
                  key={pIndex}
                  color="gray.300"
                  fontSize="md"
                  lineHeight="1.6"
                  mb={3}
                >
                  {paragraph}
                </Text>
              ))}
            </Box>
          ))}
        </VStack>
      )
    }

    // If it's just a string (fallback)
    return (
      <Text color="gray.300" fontSize="md" lineHeight="1.6">
        {typeof analysis === 'string' ? analysis : analysis.rawText || 'No analysis available'}
      </Text>
    )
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
                    {/* Mobile-First Responsive Layout */}
                    <VStack spacing={4} w="full">
                      {/* Search Input - Full Width on Mobile */}
                      <InputGroup w="full" maxW={{ base: "full", md: "400px" }}>
                        <InputLeftElement pointerEvents="none">
                          <Icon as={FaSearch} color="gray.400" />
                        </InputLeftElement>
                        <Input
                          id="search-input"
                          placeholder="Enter stock symbol..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value.toUpperCase())}
                          bg="#121212"
                          borderColor="#2a2a2a"
                          color="white"
                          _placeholder={{ color: 'gray.400' }}
                          _hover={{ borderColor: '#1DB954' }}
                          _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                          fontSize={{ base: "16px", md: "14px" }} // Prevents zoom on iOS
                        />
                        <InputRightElement>
                          <Tooltip label="Keyboard shortcuts" placement="top">
                            <IconButton
                              size="sm"
                              variant="ghost"
                              icon={<FaKeyboard />}
                              onClick={onKeyboardModalOpen}
                              aria-label="Keyboard shortcuts"
                              display={{ base: "none", md: "flex" }}
                            />
                          </Tooltip>
                        </InputRightElement>
                      </InputGroup>

                      {/* Controls Row - Responsive */}
                      <HStack spacing={3} w="full" justify="space-between">
                      <Select
                          maxW={{ base: "120px", md: "150px" }}
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                        bg="#121212"
                        borderColor="#2a2a2a"
                        color="white"
                        _hover={{ borderColor: '#1DB954' }}
                        _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                          fontSize={{ base: "sm", md: "md" }}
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
                          size={{ base: "md", md: "md" }}
                          flex={1}
                          maxW={{ base: "200px", md: "none" }}
                      >
                          <Text display={{ base: "none", sm: "block" }}>
                        Generate Prediction
                          </Text>
                          <Text display={{ base: "block", sm: "none" }}>
                            Predict
                          </Text>
                        </Button>

                        {/* Mobile Menu Button */}
                        <Button
                          size="md"
                          variant="outline"
                          borderColor="#2a2a2a"
                          color="gray.400"
                          _hover={{ borderColor: '#1DB954', color: '#1DB954' }}
                          onClick={onKeyboardModalOpen}
                          display={{ base: "flex", md: "none" }}
                          leftIcon={<FaKeyboard />}
                        >
                          Help
                      </Button>
                    </HStack>
                    </VStack>

                    {/* Quick Symbol Selection - Mobile Optimized */}
                    <Box w="full">
                      <VStack spacing={3} align="stretch">
                        <HStack justify="space-between" mb={2}>
                          <Text color="gray.400" fontSize="sm">Quick Select:</Text>
                          <HStack spacing={2} display={{ base: "none", md: "flex" }}>
                            <Button
                              size="xs"
                              variant="ghost"
                              leftIcon={<FaHistory />}
                              onClick={onHistoryModalOpen}
                              color="gray.400"
                              _hover={{ color: '#1DB954' }}
                            >
                              History
                            </Button>
                            <Button
                              size="xs"
                              variant="ghost"
                              leftIcon={<FaKeyboard />}
                              onClick={onKeyboardModalOpen}
                              color="gray.400"
                              _hover={{ color: '#1DB954' }}
                            >
                              Shortcuts
                            </Button>
                          </HStack>
                        </HStack>

                        {/* Favorites */}
                        {favoriteSymbols.length > 0 && (
                          <Box>
                            <Text color="gray.500" fontSize="xs" mb={2}>Favorites:</Text>
                            <HStack spacing={2} flexWrap="wrap">
                              {favoriteSymbols.map(symbol => (
                                <Button
                                  key={symbol}
                                  size={{ base: "md", md: "sm" }}
                                  variant="solid"
                                  bg="#FFD700"
                                  color="black"
                                  _hover={{ bg: "#FFA500" }}
                                  _active={{ bg: "#FF8C00" }}
                                  onClick={() => handleSymbolSelect(symbol)}
                                  rightIcon={<FaStar />}
                                  minH={{ base: "40px", md: "32px" }}
                                  px={{ base: 4, md: 3 }}
                                >
                                  {symbol}
                                </Button>
                              ))}
                            </HStack>
                          </Box>
                        )}

                        {/* Popular Symbols */}
                        <Box>
                          <Text color="gray.500" fontSize="xs" mb={2}>Popular:</Text>
                      <HStack spacing={2} flexWrap="wrap">
                        {['NVDA', 'AAPL', 'MSFT', 'GOOGL', 'META', 'TSLA', 'AMZN', 'TSM'].map(symbol => (
                          <Button
                            key={symbol}
                                size={{ base: "md", md: "sm" }}
                            variant="outline"
                            borderColor="#2a2a2a"
                            color="gray.400"
                            _hover={{ borderColor: '#1DB954', color: '#1DB954' }}
                                _active={{ borderColor: '#1DB954', color: '#1DB954', bg: 'rgba(29, 185, 84, 0.1)' }}
                            onClick={() => handleSymbolSelect(symbol)}
                                onTouchStart={() => {}} // Improve touch responsiveness
                                rightIcon={
                                  favoriteSymbols.includes(symbol) ? (
                                    <FaStar color="#FFD700" />
                                  ) : (
                                    <FaStar color="transparent" />
                                  )
                                }
                                onContextMenu={(e) => {
                                  e.preventDefault()
                                  toggleFavorite(symbol)
                                }}
                                minH={{ base: "40px", md: "32px" }}
                                px={{ base: 4, md: 3 }}
                          >
                            {symbol}
                          </Button>
                        ))}
                      </HStack>
                        </Box>

                        {/* Mobile Touch Instructions */}
                        <Text color="gray.500" fontSize="xs" textAlign="center" display={{ base: "block", md: "none" }}>
                          Tap symbols to select • Long press to favorite
                        </Text>
                        <Text color="gray.500" fontSize="xs" textAlign="center" display={{ base: "none", md: "block" }}>
                          Click symbols to select • Right-click to favorite
                        </Text>
                      </VStack>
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
          <Center py={{ base: 12, md: 20 }}>
            <VStack spacing={6} maxW={{ base: "full", md: "md" }} px={4}>
            <VStack spacing={4}>
                <Spinner size={{ base: "lg", md: "xl" }} color="#1DB954" thickness="4px" />
                <Text color="gray.300" fontSize={{ base: "md", md: "lg" }} fontWeight="bold" textAlign="center">
                  {loadingStage || 'Generating AI prediction...'}
                </Text>
                <Progress
                  value={loadingProgress}
                  size="lg"
                  colorScheme="green"
                  bg="gray.700"
                  borderRadius="full"
                  w="full"
                  hasStripe
                  isAnimated
                />
                <Text color="gray.400" fontSize="sm">
                  {loadingProgress}% complete
                </Text>
              </VStack>

              <Card bg="#1a1a1a" borderRadius="lg" border="1px solid" borderColor="#2a2a2a" w="full">
                <CardBody p={{ base: 3, md: 4 }}>
                  <VStack spacing={3}>
                    <HStack spacing={2}>
                      <Icon as={FaClock} color="#1DB954" boxSize={4} />
                      <Text color="gray.300" fontSize="sm" fontWeight="bold">
                        Estimated Time Remaining
                      </Text>
                    </HStack>
                    <Text color="#1DB954" fontSize={{ base: "md", md: "lg" }} fontWeight="bold">
                      {Math.max(1, Math.ceil((100 - loadingProgress) / 20))} seconds
                    </Text>
                    <Text color="gray.400" fontSize="xs" textAlign="center">
                      AI is analyzing market data, news sentiment, and technical indicators
                    </Text>
                  </VStack>
                </CardBody>
              </Card>
            </VStack>
          </Center>
        )}

        {error && (
          <Alert status="error" borderRadius="lg" mb={6}>
            <AlertIcon />
            <VStack align="start" spacing={3} w="full">
            <AlertTitle>Prediction Error!</AlertTitle>
              <AlertDescription>
                {typeof error === 'string' ? error : error.message}
              </AlertDescription>
              {typeof error === 'object' && error.details && (
                <Box>
                  <Text fontSize="sm" color="gray.300" mb={2}>Technical Details:</Text>
                  <Code fontSize="xs" colorScheme="red" p={2} borderRadius="md">
                    {error.details}
                  </Code>
                </Box>
              )}
              {typeof error === 'object' && error.canRetry && (
                <HStack spacing={3}>
                  <Button
                    size="sm"
                    colorScheme="red"
                    variant="outline"
                    leftIcon={<FaRedo />}
                    onClick={() => generatePrediction(error.symbol || selectedSymbol)}
                  >
                    Retry Prediction
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setError(null)}
                  >
                    Dismiss
                  </Button>
                </HStack>
              )}
            </VStack>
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
                        <Button
                          size="sm"
                          variant="ghost"
                          color="gray.400"
                          _hover={{ color: "#1DB954" }}
                          onClick={() => toggleFavorite(predictionData.symbol)}
                          leftIcon={<FaStar />}
                        >
                          {favoriteSymbols.includes(predictionData.symbol) ? 'Favorited' : 'Favorite'}
                        </Button>
                      </HStack>
                      <HStack spacing={4} fontSize="sm" color="gray.400">
                        <HStack spacing={1}>
                          <Icon as={FaClock} boxSize={3} />
                          <Text>Timeframe: {predictionData.prediction?.timeframe || timeframe}</Text>
                        </HStack>
                        <HStack spacing={1}>
                          <Icon as={FaDatabase} boxSize={3} />
                          <Text>Updated: {formatDate(predictionData.dataSources?.lastUpdated)}</Text>
                        </HStack>
                        {lastAnalysisTime && (
                          <HStack spacing={1}>
                            <Icon as={FaCog} boxSize={3} />
                            <Text>Analysis: {formatDate(lastAnalysisTime)}</Text>
                          </HStack>
                        )}
                      </HStack>
                    </VStack>
                    <HStack spacing={3} flexWrap="wrap">
                      <Button
                        size="sm"
                        variant="outline"
                        borderColor="#1DB954"
                        color="#1DB954"
                        _hover={{ bg: "#1DB954", color: "white" }}
                        leftIcon={<FaDownload />}
                        onClick={() => exportPrediction(predictionData)}
                      >
                        Export
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        color="gray.400"
                        _hover={{ color: "#1DB954" }}
                        onClick={() => setIsExpanded(!isExpanded)}
                        leftIcon={isExpanded ? <FaCompress /> : <FaExpand />}
                      >
                        {isExpanded ? 'Collapse' : 'Expand'}
                      </Button>
                      <Button
                        size="sm"
                        variant={autoRefresh ? "solid" : "outline"}
                        colorScheme={autoRefresh ? "green" : "gray"}
                        onClick={autoRefresh ? stopAutoRefresh : startAutoRefresh}
                        leftIcon={<FaCog />}
                      >
                        {autoRefresh ? 'Auto-Refresh ON' : 'Auto-Refresh'}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        color="gray.400"
                        _hover={{ color: "#1DB954" }}
                        onClick={checkForUpdates}
                        leftIcon={<FaDatabase />}
                      >
                        Check Updates
                      </Button>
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
                    </HStack>
                  </Flex>

                  <Divider borderColor="whiteAlpha.300" />

                  {/* Price Prediction */}
                  <VStack spacing={6}>
                    <HStack spacing={2} justify="center">
                      <Icon as={FaChartLine} color="#1DB954" boxSize={5} />
                      <Text color="gray.300" fontSize="xl" fontWeight="bold">
                        Price Prediction Analysis
                    </Text>
                    </HStack>

                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 4, md: 6 }} w="full">
                      {/* Current Price Card */}
                      <Card bg="rgba(255, 255, 255, 0.05)" border="1px solid" borderColor="whiteAlpha.200">
                        <CardBody p={{ base: 4, md: 6 }} textAlign="center">
                          <VStack spacing={3}>
                            <Icon as={FaDatabase} color="blue.400" boxSize={{ base: 5, md: 6 }} />
                            <Text color="gray.400" fontSize="sm" fontWeight="bold">Current Price</Text>
                            <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="bold" color="white">
                          {formatCurrency(predictionData.prediction?.currentPrice || 0)}
                        </Text>
                            <Text color="gray.500" fontSize="xs">
                              Market Data
                        </Text>
                      </VStack>
                        </CardBody>
                      </Card>

                      {/* Predicted Price Card */}
                      <Card bg="rgba(29, 185, 84, 0.1)" border="2px solid" borderColor="#1DB954">
                        <CardBody p={{ base: 4, md: 6 }} textAlign="center">
                          <VStack spacing={3}>
                            <Icon as={FaRobot} color="#1DB954" boxSize={{ base: 5, md: 6 }} />
                            <Text color="gray.400" fontSize="sm" fontWeight="bold">AI Predicted Price</Text>
                            <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="bold" color="#1DB954">
                          {formatCurrency(predictionData.prediction?.predictedPrice || 0)}
                        </Text>
                            <Text color="gray.500" fontSize="xs">
                              AI Analysis
                        </Text>
                      </VStack>
                        </CardBody>
                      </Card>

                      {/* Expected Change Card */}
                      <Card bg={predictionData.prediction?.priceChangePercent >= 0 ?
                        "rgba(72, 187, 120, 0.1)" : "rgba(245, 101, 101, 0.1)"}
                        border="1px solid"
                        borderColor={predictionData.prediction?.priceChangePercent >= 0 ? "green.700" : "red.700"}>
                        <CardBody p={{ base: 4, md: 6 }} textAlign="center">
                          <VStack spacing={3}>
                          <Icon
                            as={predictionData.prediction?.priceChangePercent >= 0 ? FaArrowUp : FaArrowDown}
                            color={predictionData.prediction?.priceChangePercent >= 0 ? 'green.400' : 'red.400'}
                              boxSize={{ base: 5, md: 6 }}
                          />
                            <Text color="gray.400" fontSize="sm" fontWeight="bold">Expected Change</Text>
                          <Text
                              fontSize={{ base: "2xl", md: "3xl" }}
                            fontWeight="bold"
                            color={predictionData.prediction?.priceChangePercent >= 0 ? 'green.400' : 'red.400'}
                          >
                            {predictionData.prediction?.priceChangePercent >= 0 ? '+' : ''}
                            {predictionData.prediction?.priceChangePercent?.toFixed(2) || 0}%
                          </Text>
                            <Text color="gray.500" fontSize="xs">
                              {timeframe} timeframe
                            </Text>
                      </VStack>
                        </CardBody>
                      </Card>
                    </SimpleGrid>

                    {/* Additional Metrics */}
                    {isExpanded && (
                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full" mt={4}>
                        <Card bg="rgba(255, 255, 255, 0.05)" border="1px solid" borderColor="whiteAlpha.200">
                          <CardBody p={4}>
                            <VStack spacing={2}>
                              <Text color="gray.400" fontSize="sm" fontWeight="bold">Upside Potential</Text>
                              <Text color="green.400" fontSize="lg" fontWeight="bold">
                                {predictionData.prediction?.upsidePotential || '0-5%'}
                              </Text>
                            </VStack>
                          </CardBody>
                        </Card>
                        <Card bg="rgba(255, 255, 255, 0.05)" border="1px solid" borderColor="whiteAlpha.200">
                          <CardBody p={4}>
                            <VStack spacing={2}>
                              <Text color="gray.400" fontSize="sm" fontWeight="bold">Downside Risk</Text>
                              <Text color="red.400" fontSize="lg" fontWeight="bold">
                                {predictionData.prediction?.downsideRisk || '0-5%'}
                              </Text>
                            </VStack>
                          </CardBody>
                        </Card>
                      </SimpleGrid>
                    )}
                  </VStack>

                  <Divider borderColor="whiteAlpha.300" />

                  {/* Confidence Score */}
                  <VStack spacing={6}>
                    <HStack spacing={2} justify="center">
                      <Icon as={FaCog} color="#1DB954" boxSize={5} />
                      <Text color="gray.300" fontSize="xl" fontWeight="bold">
                        AI Confidence Analysis
                    </Text>
                    </HStack>

                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} w="full">
                      {/* Confidence Circle */}
                      <VStack spacing={4}>
                      <CircularProgress
                        value={predictionData.confidence}
                          size="140px"
                        color={predictionData.confidence > 70 ? 'green.400' :
                               predictionData.confidence > 50 ? 'yellow.400' : 'red.400'}
                          thickness="10px"
                      >
                          <CircularProgressLabel color="white" fontSize="2xl" fontWeight="bold">
                          {predictionData.confidence}%
                        </CircularProgressLabel>
                      </CircularProgress>
                        <Text color="gray.400" fontSize="sm" textAlign="center">
                          Overall Confidence
                        </Text>
                      </VStack>

                      {/* Confidence Details */}
                      <VStack spacing={4} align="stretch">
                        <Card bg="rgba(255, 255, 255, 0.05)" border="1px solid" borderColor="whiteAlpha.200">
                          <CardBody p={4}>
                            <VStack spacing={3} align="stretch">
                              <HStack justify="space-between">
                                <Text color="gray.400" fontSize="sm">Confidence Level</Text>
                                <Badge
                                  colorScheme={predictionData.confidence > 70 ? 'green' :
                                             predictionData.confidence > 50 ? 'yellow' : 'red'}
                                  fontSize="xs"
                                >
                                  {predictionData.confidence > 70 ? 'High' :
                                   predictionData.confidence > 50 ? 'Medium' : 'Low'}
                                </Badge>
                              </HStack>
                              <HStack justify="space-between">
                                <Text color="gray.400" fontSize="sm">Data Quality</Text>
                                <Text color="gray.300" fontSize="sm">
                                  {predictionData.dataSources?.technicalScore || 85}/100
                                </Text>
                              </HStack>
                              <HStack justify="space-between">
                                <Text color="gray.400" fontSize="sm">Analysis Depth</Text>
                                <Text color="gray.300" fontSize="sm">Comprehensive</Text>
                              </HStack>
                              <HStack justify="space-between">
                                <Text color="gray.400" fontSize="sm">Market Conditions</Text>
                                <Text color="gray.300" fontSize="sm">Current</Text>
                    </HStack>
                            </VStack>
                          </CardBody>
                        </Card>

                        {/* Confidence Indicators */}
                        <SimpleGrid columns={3} spacing={2}>
                          <VStack spacing={1}>
                            <Icon as={FaDatabase} color="blue.400" boxSize={4} />
                            <Text color="gray.400" fontSize="xs">Data</Text>
                            <Text color="blue.400" fontSize="sm" fontWeight="bold">85%</Text>
                          </VStack>
                          <VStack spacing={1}>
                            <Icon as={FaChartLine} color="green.400" boxSize={4} />
                            <Text color="gray.400" fontSize="xs">Technical</Text>
                            <Text color="green.400" fontSize="sm" fontWeight="bold">78%</Text>
                          </VStack>
                          <VStack spacing={1}>
                            <Icon as={FaBrain} color="purple.400" boxSize={4} />
                            <Text color="gray.400" fontSize="xs">AI Model</Text>
                            <Text color="purple.400" fontSize="sm" fontWeight="bold">92%</Text>
                          </VStack>
                        </SimpleGrid>
                      </VStack>
                    </SimpleGrid>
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
                    {renderStructuredAnalysis(predictionData.prediction?.reasoning) || (
                      <Text color="gray.300" fontSize="sm" lineHeight="1.6">
                        {predictionData.reasoning}
                      </Text>
                    )}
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
                            {renderStructuredAnalysis(customAnalysis.analysis.detailedAnalysis)}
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

      {/* Keyboard Shortcuts Modal */}
      <Modal isOpen={isKeyboardModalOpen} onClose={onKeyboardModalClose} size="md">
        <ModalOverlay />
        <ModalContent bg="#1a1a1a" border="1px solid" borderColor="#2a2a2a">
          <ModalHeader color="white">
            <HStack spacing={2}>
              <Icon as={FaKeyboard} color="#1DB954" />
              <Text>Keyboard Shortcuts</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton color="#1DB954" />
          <ModalBody pb={6}>
            <VStack spacing={4} align="stretch">
              <VStack spacing={2} align="stretch">
                <HStack justify="space-between">
                  <Text color="gray.300">Focus Search</Text>
                  <Kbd>Ctrl + K</Kbd>
                </HStack>
                <HStack justify="space-between">
                  <Text color="gray.300">Generate Prediction</Text>
                  <Kbd>Ctrl + Enter</Kbd>
                </HStack>
                <HStack justify="space-between">
                  <Text color="gray.300">Clear Search</Text>
                  <Kbd>Escape</Kbd>
                </HStack>
                <HStack justify="space-between">
                  <Text color="gray.300">Show Shortcuts</Text>
                  <Kbd>?</Kbd>
                </HStack>
              </VStack>

              <Divider borderColor="#2a2a2a" />

              <VStack spacing={2} align="stretch">
                <Text color="gray.400" fontSize="sm" fontWeight="bold">Tips:</Text>
                <Text color="gray.400" fontSize="sm">• Right-click symbols to add/remove from favorites</Text>
                <Text color="gray.400" fontSize="sm">• Use Tab to navigate between form elements</Text>
                <Text color="gray.400" fontSize="sm">• Press Enter in search to generate prediction</Text>
              </VStack>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Prediction History Modal */}
      <Modal isOpen={isHistoryModalOpen} onClose={onHistoryModalClose} size="lg">
        <ModalOverlay />
        <ModalContent bg="#1a1a1a" border="1px solid" borderColor="#2a2a2a">
          <ModalHeader color="white">
            <HStack spacing={2}>
              <Icon as={FaHistory} color="#1DB954" />
              <Text>Prediction History</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton color="#1DB954" />
          <ModalBody pb={6}>
            {predictionHistory.length === 0 ? (
              <VStack spacing={4} py={8}>
                <Icon as={FaHistory} color="gray.500" boxSize={12} />
                <Text color="gray.400" textAlign="center">
                  No predictions yet. Generate your first prediction to see it here.
                </Text>
              </VStack>
            ) : (
              <VStack spacing={3} align="stretch">
                {predictionHistory.map((entry, index) => (
                  <Card key={index} bg="#121212" border="1px solid" borderColor="#2a2a2a">
                    <CardBody p={4}>
                      <HStack justify="space-between" align="start">
                        <VStack align="start" spacing={1}>
                          <HStack spacing={2}>
                            <Text color="white" fontWeight="bold" fontSize="lg">
                              {entry.symbol}
                            </Text>
                            <Badge
                              colorScheme={entry.prediction?.recommendation === 'buy' ? 'green' :
                                         entry.prediction?.recommendation === 'sell' ? 'red' : 'gray'}
                              fontSize="xs"
                            >
                              {entry.prediction?.recommendation?.toUpperCase() || 'HOLD'}
                            </Badge>
                          </HStack>
                          <Text color="gray.400" fontSize="sm">
                            {formatDate(entry.timestamp)}
                          </Text>
                          <Text color="gray.300" fontSize="sm">
                            Confidence: {entry.confidence}%
                          </Text>
                        </VStack>
                        <HStack spacing={2}>
                          <Button
                            size="sm"
                            variant="outline"
                            borderColor="#1DB954"
                            color="#1DB954"
                            _hover={{ bg: "#1DB954", color: "white" }}
                            onClick={() => {
                              handleSymbolSelect(entry.symbol)
                              onHistoryModalClose()
                            }}
                          >
                            View Again
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            color="gray.400"
                            _hover={{ color: "#FFD700" }}
                            onClick={() => toggleFavorite(entry.symbol)}
                          >
                            <Icon as={FaStar} color={favoriteSymbols.includes(entry.symbol) ? "#FFD700" : "gray.400"} />
                          </Button>
                        </HStack>
                      </HStack>
                    </CardBody>
                  </Card>
                ))}
              </VStack>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </AuthWrapper>
  )
}

export default AIPredictions
