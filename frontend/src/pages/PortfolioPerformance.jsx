import React, { useState, useEffect } from 'react'
import apiService from '../services/api'
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Grid,
  Card,
  CardBody,
  CardHeader,
  Badge,
  Divider,
  Icon,
  SimpleGrid,
  Flex,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Tooltip,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  IconButton
} from '@chakra-ui/react'
import {
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
  FaSearch,
  FaFilter,
  FaDollarSign,
  FaClock,
  FaGlobe,
  FaDownload,
  FaMicrochip,
  FaBolt,
  FaHeartbeat,
  FaUniversity,
  FaLaptopCode,
  FaChartPie,
  FaAtom,
  FaBars,
  FaCrown,
  FaTrophy
} from 'react-icons/fa'
import { Link as RouterLink } from 'react-router-dom'

function PortfolioPerformance() {
  const { isOpen: isMobileMenuOpen, onOpen: onMobileMenuOpen, onClose: onMobileMenuClose } = useDisclosure()
  const [currentAssets, setCurrentAssets] = useState([])
  const [inceptionAssets, setInceptionAssets] = useState([])
  const [filteredAssets, setFilteredAssets] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('performance-desc')
  const [portfolioPerformance, setPortfolioPerformance] = useState(null)
  const [viewMode, setViewMode] = useState('sectors') // 'list' or 'sectors'
  const [topPortfolioPerformers, setTopPortfolioPerformers] = useState([])

  useEffect(() => {
    // Load both portfolio prices with error handling
    Promise.all([
      apiService.getPortfolioCurrentPrices(),
      apiService.getPortfolioPricesAtStart(),
      apiService.getTop50PercentPortfolioPerformers()
    ])
      .then(([current, inception, topPerformersData]) => {
        setCurrentAssets(current)
        setInceptionAssets(inception)
        setTopPortfolioPerformers(topPerformersData)

        // Calculate individual asset performance
        const assetsWithPerformance = calculateAssetPerformance(current, inception)
        setFilteredAssets(assetsWithPerformance)

        // Calculate overall portfolio performance
        calculatePortfolioPerformance(current, inception)
      })
      .catch(error => {
        console.error('Error loading portfolio data:', error)
        // Set empty arrays to prevent UI crashes
        setCurrentAssets([])
        setInceptionAssets([])
        setFilteredAssets([])
        setPortfolioPerformance(null)
        setTopPortfolioPerformers([])
      })
  }, [])

  useEffect(() => {
    // Filter and sort assets
    let filtered = calculateAssetPerformance(currentAssets, inceptionAssets)

    filtered = filtered.filter(asset =>
      asset.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.notes.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Sort assets
    filtered = sortAssets(filtered, sortBy)
    setFilteredAssets(filtered)
  }, [searchTerm, sortBy, currentAssets, inceptionAssets])

  const calculateAssetPerformance = (current, inception) => {
    return current.map(currentAsset => {
      const inceptionAsset = inception.find(a => a.symbol === currentAsset.symbol)

      if (currentAsset.priceDetails && inceptionAsset && inceptionAsset.priceDetails) {
        const inceptionPrice = inceptionAsset.priceDetails.currentPrice
        const currentPrice = currentAsset.priceDetails.currentPrice
        const totalChange = currentPrice - inceptionPrice
        const totalChangePercent = ((currentPrice - inceptionPrice) / inceptionPrice) * 100

        return {
          ...currentAsset,
          inceptionPrice,
          totalChange,
          totalChangePercent,
          inceptionDate: inceptionAsset.priceDetails.lastUpdated
        }
      }

      return {
        ...currentAsset,
        inceptionPrice: null,
        totalChange: null,
        totalChangePercent: null,
        inceptionDate: null
      }
    })
  }

  const calculatePortfolioPerformance = (current, inception) => {
    // Filter assets that have both inception and current prices
    const validAssets = current.filter(currentAsset => {
      const inceptionAsset = inception.find(a => a.symbol === currentAsset.symbol)
      return currentAsset.priceDetails && inceptionAsset && inceptionAsset.priceDetails
    })

    if (validAssets.length === 0) {
      setPortfolioPerformance(null)
      return
    }

    // Calculate aggregate portfolio metrics
    let totalInceptionValue = 0
    let totalCurrentValue = 0
    const performances = []

    validAssets.forEach(currentAsset => {
      const inceptionAsset = inception.find(a => a.symbol === currentAsset.symbol)
      const inceptionPrice = inceptionAsset.priceDetails.currentPrice
      const currentPrice = currentAsset.priceDetails.currentPrice
      const changePercent = ((currentPrice - inceptionPrice) / inceptionPrice) * 100

      totalInceptionValue += inceptionPrice
      totalCurrentValue += currentPrice
      performances.push(changePercent)
    })

    // Calculate portfolio-wide statistics
    const overallChange = totalCurrentValue - totalInceptionValue
    const overallChangePercent = ((totalCurrentValue - totalInceptionValue) / totalInceptionValue) * 100

    // Calculate median performance for portfolio health indicator
    const sortedPerformances = [...performances].sort((a, b) => a - b)
    const medianPerformance = sortedPerformances[Math.floor(sortedPerformances.length / 2)]

    // Calculate average performance
    const averagePerformance = performances.reduce((sum, perf) => sum + perf, 0) / performances.length

    // Get the inception date from the first asset
    const firstInceptionDate = inception.find(a => a.priceDetails)?.priceDetails?.lastUpdated
    const lastUpdateDate = current.find(a => a.priceDetails)?.priceDetails?.lastUpdated

    // Count gainers and losers
    const gainers = validAssets.filter(a => {
      const inceptionAsset = inception.find(i => i.symbol === a.symbol)
      return a.priceDetails.currentPrice > inceptionAsset.priceDetails.currentPrice
    }).length

    const losers = validAssets.filter(a => {
      const inceptionAsset = inception.find(i => i.symbol === a.symbol)
      return a.priceDetails.currentPrice < inceptionAsset.priceDetails.currentPrice
    }).length

    // Calculate strongest and weakest performers
    const assetsWithPerf = validAssets.map(asset => {
      const inceptionAsset = inception.find(i => i.symbol === asset.symbol)
      const changePercent = ((asset.priceDetails.currentPrice - inceptionAsset.priceDetails.currentPrice) / inceptionAsset.priceDetails.currentPrice) * 100
      return { symbol: asset.symbol, company: asset.company, performance: changePercent }
    })

    const strongestPerformer = assetsWithPerf.reduce((max, asset) => asset.performance > max.performance ? asset : max)
    const weakestPerformer = assetsWithPerf.reduce((min, asset) => asset.performance < min.performance ? asset : min)

    setPortfolioPerformance({
      totalAssets: validAssets.length,
      inceptionValue: totalInceptionValue,
      currentValue: totalCurrentValue,
      overallChange,
      overallChangePercent,
      medianPerformance,
      averagePerformance,
      inceptionDate: firstInceptionDate,
      lastUpdated: lastUpdateDate,
      gainers,
      losers,
      winRate: (gainers / validAssets.length) * 100,
      strongestPerformer,
      weakestPerformer
    })
  }

  const categorizeAssetBySector = (asset) => {
    const symbol = asset.symbol.toUpperCase()
    const notes = asset.notes.toLowerCase()

    // Semiconductors
    if (['NVDA', 'AMD', 'ASML', 'TSM', 'AVGO', 'SOXX', 'SMH', 'XSD'].includes(symbol)) {
      return 'Semiconductors & AI Hardware'
    }

    // Energy & Resources
    if (['CCJ', 'URG', 'BHP', 'RIO', 'LIT', 'HTHIY', 'NEE', 'URA', 'XOM', 'OKLO', 'MP', 'USAR', 'PPTA'].includes(symbol) ||
        notes.includes('uranium') || notes.includes('mining') || notes.includes('energy') ||
        notes.includes('battery') || notes.includes('lithium') || notes.includes('nuclear') ||
        notes.includes('rare earth') || notes.includes('antimony')) {
      return 'Energy & Resources'
    }

    // Healthcare & Biotech
    if (['LLY', 'NVO', 'VRTX', 'CRSP', 'UNH', 'PFE', 'PTGX', 'ABVX', 'NAMS', 'MLYS'].includes(symbol) ||
        notes.includes('therapeutics') || notes.includes('pharma') || notes.includes('healthcare') ||
        notes.includes('biotech') || notes.includes('gene') || notes.includes('clinical') ||
        notes.includes('cardiovascular') || notes.includes('hypertension') || notes.includes('cholesterol')) {
      return 'Healthcare & Biotech'
    }

    // Fintech & Payments
    if (['XYZ', 'PYPL', 'PGY', 'SOFI', 'ARKF', 'COIN'].includes(symbol) ||
        notes.includes('fintech') || notes.includes('payment') || notes.includes('lending') ||
        notes.includes('bank') || notes.includes('crypto exchange')) {
      return 'Fintech & Payments'
    }

    // Tech & Cloud
    if (['MSFT', 'META', 'AMZN', 'MDB', 'TEAM', 'DOCU', 'EPAM', 'BABA', 'PLTR', 'APLD', 'ESTC'].includes(symbol) ||
        notes.includes('cloud') || notes.includes('software') || notes.includes('ai research') ||
        notes.includes('database') || notes.includes('collaboration') || notes.includes('e-commerce') ||
        notes.includes('data center') || notes.includes('elasticsearch') || notes.includes('ai/ml')) {
      return 'Technology & Cloud'
    }

    // Investment & Finance
    if (['SFTBY', 'BLK', 'SPYD', 'RDVY'].includes(symbol) ||
        notes.includes('asset manager') || notes.includes('dividend') || notes.includes('etf') ||
        notes.includes('vision fund')) {
      return 'Investment & Finance'
    }

    // Emerging Tech
    if (['EETH', 'QBTS'].includes(symbol) ||
        notes.includes('quantum') || notes.includes('ethereum') || notes.includes('blockchain')) {
      return 'Emerging Technologies'
    }

    return 'Other'
  }

  const getSectorIcon = (sectorName) => {
    switch(sectorName) {
      case 'Semiconductors & AI Hardware': return FaMicrochip
      case 'Energy & Resources': return FaBolt
      case 'Healthcare & Biotech': return FaHeartbeat
      case 'Fintech & Payments': return FaUniversity
      case 'Technology & Cloud': return FaLaptopCode
      case 'Investment & Finance': return FaChartPie
      case 'Emerging Technologies': return FaAtom
      default: return FaChartLine
    }
  }

  const groupAssetsBySector = (assets) => {
    const sectors = {}

    assets.forEach(asset => {
      const sector = categorizeAssetBySector(asset)
      if (!sectors[sector]) {
        sectors[sector] = []
      }
      sectors[sector].push(asset)
    })

    // Sort sectors by total value
    return Object.entries(sectors).sort((a, b) => b[1].length - a[1].length)
  }

  const sortAssets = (assetsArray, sortMethod) => {
    const sorted = [...assetsArray]

    switch(sortMethod) {
      case 'performance-desc':
        return sorted.sort((a, b) => (b.totalChangePercent || 0) - (a.totalChangePercent || 0))
      case 'performance-asc':
        return sorted.sort((a, b) => (a.totalChangePercent || 0) - (b.totalChangePercent || 0))
      case 'price-desc':
        return sorted.sort((a, b) => (b.priceDetails?.currentPrice || 0) - (a.priceDetails?.currentPrice || 0))
      case 'price-asc':
        return sorted.sort((a, b) => (a.priceDetails?.currentPrice || 0) - (b.priceDetails?.currentPrice || 0))
      case 'symbol-asc':
        return sorted.sort((a, b) => a.symbol.localeCompare(b.symbol))
      case 'company-asc':
        return sorted.sort((a, b) => a.company.localeCompare(b.company))
      default:
        return sorted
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

  const handleDownloadJSON = () => {
    // Create a comprehensive report with performance data
    const reportData = filteredAssets.map(asset => ({
      company: asset.company,
      symbol: asset.symbol,
      notes: asset.notes,
      inceptionPrice: asset.inceptionPrice,
      currentPrice: asset.priceDetails?.currentPrice,
      totalChange: asset.totalChange,
      totalChangePercent: asset.totalChangePercent,
      inceptionDate: asset.inceptionDate,
      lastUpdated: asset.priceDetails?.lastUpdated
    }))

    const dataStr = JSON.stringify(reportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })

    // Create download link
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `portfolio_performance_${new Date().toISOString().split('T')[0]}.json`

    // Trigger download
    document.body.appendChild(link)
    link.click()

    // Cleanup
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <Box minH="100vh" bg="#191414">
      {/* Header */}
      <Box bg="#121212" borderBottom="1px solid" borderColor="#2a2a2a" py={4}>
        <Container maxW="7xl">
          <Flex justify="space-between" align="center">
            <HStack spacing={4}>
              <Heading size="lg" color="#1DB954" as={RouterLink} to="/" cursor="pointer">
                Affect.fund
              </Heading>
            </HStack>

            {/* Desktop Navigation */}
            <HStack spacing={4} display={{ base: "none", md: "flex" }}>
              <Button
                variant="outline"
                size="sm"
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as={RouterLink}
                to="/pulse"
              >
                Market Pulse
              </Button>
              <Button
                variant="outline"
                size="sm"
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as={RouterLink}
                to="/portfolio"
                bg="#1DB954"
                color="white"
              >
                Portfolio
              </Button>
              <Button
                variant="outline"
                size="sm"
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as={RouterLink}
                to="/news"
              >
                News Hub
              </Button>
              <Button
                variant="outline"
                size="sm"
                borderColor="#FFD700"
                color="#FFD700"
                _hover={{ bg: "#FFD700", color: "black" }}
                as={RouterLink}
                to="/ai-predictions"
                leftIcon={<FaCrown />}
              >
                AI Predictions
              </Button>
              <Button
                variant="outline"
                size="sm"
                borderColor="#FF6B6B"
                color="#FF6B6B"
                _hover={{ bg: "#FF6B6B", color: "white" }}
                as={RouterLink}
                to="/top-performers"
                leftIcon={<FaTrophy />}
              >
                Top Performers
              </Button>
            </HStack>

            {/* Mobile Menu Button */}
            <IconButton
              display={{ base: "flex", md: "none" }}
              onClick={onMobileMenuOpen}
              icon={<FaBars />}
              variant="outline"
              borderColor="#1DB954"
              color="#1DB954"
              _hover={{ bg: "#1DB954", color: "white" }}
              aria-label="Open menu"
            />
          </Flex>
        </Container>
      </Box>

      {/* Mobile Navigation Drawer */}
      <Drawer isOpen={isMobileMenuOpen} placement="right" onClose={onMobileMenuClose}>
        <DrawerOverlay />
        <DrawerContent bg="#121212" borderLeft="1px solid" borderColor="#2a2a2a">
          <DrawerCloseButton color="#1DB954" />
          <DrawerHeader color="#1DB954" borderBottom="1px solid" borderColor="#2a2a2a">
            Menu
          </DrawerHeader>
          <DrawerBody>
            <VStack spacing={4} align="stretch" pt={4}>
              <Button
                variant="outline"
                size="md"
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as={RouterLink}
                to="/pulse"
                onClick={onMobileMenuClose}
                w="full"
              >
                Market Pulse
              </Button>
              <Button
                variant="outline"
                size="md"
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as={RouterLink}
                to="/portfolio"
                onClick={onMobileMenuClose}
                w="full"
                bg="#1DB954"
                color="white"
              >
                Portfolio
              </Button>
              <Button
                variant="outline"
                size="md"
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as={RouterLink}
                to="/news"
                onClick={onMobileMenuClose}
                w="full"
              >
                News Hub
              </Button>
              <Button
                variant="outline"
                size="md"
                borderColor="#FFD700"
                color="#FFD700"
                _hover={{ bg: "#FFD700", color: "black" }}
                as={RouterLink}
                to="/ai-predictions"
                onClick={onMobileMenuClose}
                w="full"
                leftIcon={<FaCrown />}
              >
                AI Predictions
              </Button>
              <Button
                variant="outline"
                size="md"
                borderColor="#FF6B6B"
                color="#FF6B6B"
                _hover={{ bg: "#FF6B6B", color: "white" }}
                as={RouterLink}
                to="/top-performers"
                onClick={onMobileMenuClose}
                w="full"
                leftIcon={<FaTrophy />}
              >
                Top Performers
              </Button>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Breaking News Banner */}
      <Box bg="linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)" borderBottom="2px solid" borderColor="blue.700">
        <Container maxW="7xl" py={3}>
          <HStack spacing={3} justify="center" flexWrap="wrap">
            <Badge bg="white" color="blue.600" px={3} py={1} borderRadius="full" fontWeight="bold" fontSize="xs">
              MARKET NEWS
            </Badge>
            <Text color="white" fontSize={{ base: 'sm', md: 'md' }} fontWeight="medium" textAlign="center">
            </Text>
          </HStack>
        </Container>
      </Box>

      {/* Hero Section */}
      <Container maxW="7xl" py={12}>
        <VStack spacing={6} textAlign="center">
          <VStack spacing={4}>
            <Heading
              as="h1"
              size="3xl"
              bgGradient="linear(to-r, #1DB954, #1ed760)"
              bgClip="text"
              fontWeight="bold"
            >
              Portfolio Performance
            </Heading>
            <Text fontSize="xl" color="gray.300" maxW="3xl">
              Track performance since inception across {portfolioPerformance?.totalAssets || currentAssets.length} portfolio holdings
            </Text>
          </VStack>
        </VStack>
      </Container>

      {/* Portfolio Performance - Primary Focus */}
      <Container maxW="7xl" pb={8}>
        {portfolioPerformance && (
          <Card
            bg="linear-gradient(135deg, #1a1a1a 0%, #0d4d2b 100%)"
            borderRadius="2xl"
            border="2px solid"
            borderColor="#1DB954"
            boxShadow="0 8px 32px rgba(29, 185, 84, 0.3)"
          >
            <CardBody p={8}>
              <VStack spacing={6} align="stretch">
                {/* Main Performance Metric */}
                <VStack spacing={2} textAlign="center">
                  <HStack justify="center" spacing={2} mb={1}>
                    <Icon as={FaGlobe} color="#1DB954" boxSize={6} />
                    <Text fontSize="lg" color="gray.300" fontWeight="bold">
                      Overall Portfolio Growth Since Inception
                    </Text>
                  </HStack>
                  <HStack justify="center" spacing={4}>
                    <Stat textAlign="center">
                      <StatNumber
                        fontSize="6xl"
                        color={portfolioPerformance.overallChangePercent >= 0 ? 'green.400' : 'red.400'}
                        fontWeight="bold"
                      >
                        {portfolioPerformance.overallChangePercent >= 0 ? '+' : ''}
                        {portfolioPerformance.overallChangePercent.toFixed(2)}%
                      </StatNumber>
                    </Stat>
                  </HStack>
                  <HStack spacing={2} justify="center">
                    <Icon
                      as={portfolioPerformance.overallChangePercent >= 0 ? FaArrowUp : FaArrowDown}
                      color={portfolioPerformance.overallChangePercent >= 0 ? 'green.400' : 'red.400'}
                      boxSize={5}
                    />
                    <Text
                      fontSize="2xl"
                      color={portfolioPerformance.overallChangePercent >= 0 ? 'green.400' : 'red.400'}
                      fontWeight="semibold"
                    >
                      Aggregate Growth: {portfolioPerformance.overallChangePercent >= 0 ? '+' : ''}
                      {formatCurrency(portfolioPerformance.overallChange)}
                    </Text>
                  </HStack>
                </VStack>

                <Divider borderColor="whiteAlpha.300" />

                {/* Portfolio Health Indicators */}
                <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6}>
                  <Stat textAlign="center">
                    <StatLabel color="gray.400" fontSize="sm">Average Performance</StatLabel>
                    <StatNumber
                      color={portfolioPerformance.averagePerformance >= 0 ? 'green.400' : 'red.400'}
                      fontSize="2xl"
                    >
                      {portfolioPerformance.averagePerformance >= 0 ? '+' : ''}
                      {portfolioPerformance.averagePerformance.toFixed(2)}%
                    </StatNumber>
                    <StatHelpText color="gray.500" fontSize="xs">
                      Mean across {portfolioPerformance.totalAssets} holdings
                    </StatHelpText>
                  </Stat>

                  <Stat textAlign="center">
                    <StatLabel color="gray.400" fontSize="sm">Median Performance</StatLabel>
                    <StatNumber
                      color={portfolioPerformance.medianPerformance >= 0 ? 'green.400' : 'red.400'}
                      fontSize="2xl"
                    >
                      {portfolioPerformance.medianPerformance >= 0 ? '+' : ''}
                      {portfolioPerformance.medianPerformance.toFixed(2)}%
                    </StatNumber>
                    <StatHelpText color="gray.500" fontSize="xs">
                      Portfolio midpoint
                    </StatHelpText>
                  </Stat>

                  <Stat textAlign="center">
                    <StatLabel color="gray.400" fontSize="sm">Win Rate</StatLabel>
                    <StatNumber color="#1DB954" fontSize="2xl">
                      {portfolioPerformance.winRate.toFixed(1)}%
                    </StatNumber>
                    <StatHelpText color="gray.500" fontSize="xs">
                      {portfolioPerformance.gainers} gainers / {portfolioPerformance.losers} losers
                    </StatHelpText>
                  </Stat>

                  <Stat textAlign="center">
                    <StatLabel color="gray.400" fontSize="sm">Total Holdings</StatLabel>
                    <StatNumber color="white" fontSize="2xl">{portfolioPerformance.totalAssets}</StatNumber>
                    <StatHelpText color="gray.500" fontSize="xs">
                      Tracked positions
                    </StatHelpText>
                  </Stat>
                </SimpleGrid>

                <Divider borderColor="whiteAlpha.300" />

                {/* Top and Bottom Performers */}
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                  <Box
                    bg="rgba(72, 187, 120, 0.1)"
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor="green.700"
                  >
                    <HStack spacing={2} mb={2}>
                      <Icon as={FaArrowUp} color="green.400" boxSize={5} />
                      <Text fontSize="sm" color="gray.300" fontWeight="bold">
                        Top Performer
                      </Text>
                    </HStack>
                    <Text fontSize="lg" color="white" fontWeight="semibold" noOfLines={1}>
                      {portfolioPerformance.strongestPerformer.symbol}
                    </Text>
                    <Text fontSize="sm" color="gray.400" mb={2} noOfLines={1}>
                      {portfolioPerformance.strongestPerformer.company}
                    </Text>
                    <Text fontSize="2xl" color="green.400" fontWeight="bold">
                      +{portfolioPerformance.strongestPerformer.performance.toFixed(2)}%
                    </Text>
                  </Box>

                  <Box
                    bg="rgba(245, 101, 101, 0.1)"
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor="red.700"
                  >
                    <HStack spacing={2} mb={2}>
                      <Icon as={FaArrowDown} color="red.400" boxSize={5} />
                      <Text fontSize="sm" color="gray.300" fontWeight="bold">
                        Bottom Performer
                      </Text>
                    </HStack>
                    <Text fontSize="lg" color="white" fontWeight="semibold" noOfLines={1}>
                      {portfolioPerformance.weakestPerformer.symbol}
                    </Text>
                    <Text fontSize="sm" color="gray.400" mb={2} noOfLines={1}>
                      {portfolioPerformance.weakestPerformer.company}
                    </Text>
                    <Text fontSize="2xl" color="red.400" fontWeight="bold">
                      {portfolioPerformance.weakestPerformer.performance.toFixed(2)}%
                    </Text>
                  </Box>
                </SimpleGrid>

                <Divider borderColor="whiteAlpha.300" />

                {/* Dates */}
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                  <HStack justify="center" spacing={2}>
                    <Icon as={FaClock} color="gray.500" boxSize={4} />
                    <Text fontSize="sm" color="gray.400">
                      Inception: {formatDate(portfolioPerformance.inceptionDate)}
                    </Text>
                  </HStack>
                  <HStack justify="center" spacing={2}>
                    <Icon as={FaClock} color="gray.500" boxSize={4} />
                    <Text fontSize="sm" color="gray.400">
                      Last Updated: {formatDate(portfolioPerformance.lastUpdated)}
                    </Text>
                  </HStack>
                </SimpleGrid>
              </VStack>
            </CardBody>
          </Card>
        )}
      </Container>

      {/* Top Portfolio Performers Section */}
      {topPortfolioPerformers.length > 0 && (
        <>
          <Container maxW="7xl" pb={8}>
            <VStack spacing={6} align="stretch">
              <VStack spacing={2} textAlign="center">
                <Heading
                  as="h2"
                  size="2xl"
                  bgGradient="linear(to-r, #1DB954, #1ed760)"
                  bgClip="text"
                  fontWeight="bold"
                >
                  🏆 Top Portfolio Performers
                </Heading>
                <Text fontSize="lg" color="gray.300" maxW="3xl">
                  Best performing holdings from your portfolio (top 50% by performance)
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                {topPortfolioPerformers.slice(0, 9).map((performer, index) => (
                  <Card
                    key={index}
                    bg="linear-gradient(135deg, #1a1a1a 0%, #0d4d2b 100%)"
                    borderRadius="xl"
                    border="2px solid"
                    borderColor="#1DB954"
                    _hover={{
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 32px rgba(29, 185, 84, 0.3)'
                    }}
                    transition="all 0.3s"
                  >
                    <CardBody p={6}>
                      <VStack spacing={4} align="stretch">
                        <Flex justify="space-between" align="start">
                          <VStack align="start" spacing={1} flex="1">
                            <HStack spacing={2}>
                              <Text fontSize="2xl" fontWeight="bold" color="white">
                                #{index + 1}
                              </Text>
                              <Heading size="md" color="white" noOfLines={1}>
                                {performer.symbol}
                              </Heading>
                            </HStack>
                            <Text fontSize="sm" color="gray.400" noOfLines={1}>
                              {performer.company}
                            </Text>
                          </VStack>
                          <Badge
                            bg="#1DB954"
                            color="white"
                            px={3}
                            py={1}
                            borderRadius="full"
                            fontSize="xs"
                            fontWeight="bold"
                          >
                            💼
                          </Badge>
                        </Flex>

                        <Box
                          bg="rgba(72, 187, 120, 0.1)"
                          p={4}
                          borderRadius="lg"
                          border="1px solid"
                          borderColor="green.700"
                        >
                          <VStack spacing={2}>
                            <HStack spacing={2}>
                              <Icon as={FaArrowUp} color="green.400" boxSize={5} />
                              <Text fontSize="sm" color="gray.300" fontWeight="bold">
                                Performance
                              </Text>
                            </HStack>
                            <Text fontSize="3xl" color="green.400" fontWeight="bold">
                              +{performer.percentChange.toFixed(2)}%
                            </Text>
                            <HStack spacing={4} fontSize="sm" color="gray.400">
                              <Text>Start: {formatCurrency(performer.startPrice)}</Text>
                              <Text>Current: {formatCurrency(performer.currentPrice)}</Text>
                            </HStack>
                            <Text fontSize="xl" color="green.400" fontWeight="semibold">
                              {formatCurrency(performer.priceChange)}
                            </Text>
                          </VStack>
                        </Box>

                        <Box>
                          <HStack spacing={2} mb={2}>
                            <Icon as={FaChartLine} color="#1DB954" boxSize={3} />
                            <Text fontSize="xs" color="gray.500" fontWeight="medium">Investment Thesis</Text>
                          </HStack>
                          <Text fontSize="xs" color="gray.400" noOfLines={3}>
                            {performer.notes}
                          </Text>
                        </Box>

                        <HStack spacing={2} pt={2}>
                          <Icon as={FaClock} color="gray.500" boxSize={3} />
                          <Text fontSize="xs" color="gray.500">
                            {formatDate(performer.currentDate)}
                          </Text>
                        </HStack>
                      </VStack>
                    </CardBody>
                  </Card>
                ))}
              </SimpleGrid>

              {topPortfolioPerformers.length > 9 && (
                <Text color="gray.400" fontSize="sm" textAlign="center" mt={4}>
                  Showing top 9 of {topPortfolioPerformers.length} portfolio performers
                </Text>
              )}
            </VStack>
          </Container>

          <Divider borderColor="#2a2a2a" />
        </>
      )}

      <Divider borderColor="#2a2a2a" />

      {/* Filters and Search */}
      <Container maxW="7xl" py={8}>
        <VStack spacing={4} align="stretch">
          <HStack spacing={4} flexWrap="wrap">
            <InputGroup maxW="400px">
              <InputLeftElement pointerEvents="none">
                <Icon as={FaSearch} color="gray.400" />
              </InputLeftElement>
              <Input
                placeholder="Search by company, symbol, or notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                bg="#1a1a1a"
                borderColor="#2a2a2a"
                color="white"
                _placeholder={{ color: 'gray.400' }}
                _hover={{ borderColor: '#1DB954' }}
                _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
              />
            </InputGroup>

            <Select
              maxW="250px"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              bg="#1a1a1a"
              borderColor="#2a2a2a"
              color="white"
              icon={<FaFilter />}
              _hover={{ borderColor: '#1DB954' }}
              _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
            >
              <option value="performance-desc">Best Performance</option>
              <option value="performance-asc">Worst Performance</option>
              <option value="price-desc">Highest Price</option>
              <option value="price-asc">Lowest Price</option>
              <option value="symbol-asc">Symbol (A-Z)</option>
              <option value="company-asc">Company (A-Z)</option>
            </Select>

            <Button
              leftIcon={<FaDownload />}
              onClick={handleDownloadJSON}
              bg="#1DB954"
              color="white"
              size="md"
              _hover={{ bg: "#1ed760" }}
              _active={{ bg: "#1aa34a" }}
              isDisabled={currentAssets.length === 0}
            >
              Download Report
            </Button>

            <Text color="gray.400" fontSize="sm" ml="auto">
              Showing {filteredAssets.length} of {currentAssets.length} holdings
            </Text>
          </HStack>

          {/* View Mode Toggle */}
          <HStack spacing={2}>
            <Text color="gray.400" fontSize="sm">View:</Text>
            <Button
              size="sm"
              bg={viewMode === 'sectors' ? '#1DB954' : '#1a1a1a'}
              color={viewMode === 'sectors' ? 'white' : 'gray.400'}
              borderColor="#2a2a2a"
              border="1px solid"
              _hover={{ bg: viewMode === 'sectors' ? '#1ed760' : '#2a2a2a' }}
              onClick={() => setViewMode('sectors')}
            >
              By Sector
            </Button>
            <Button
              size="sm"
              bg={viewMode === 'list' ? '#1DB954' : '#1a1a1a'}
              color={viewMode === 'list' ? 'white' : 'gray.400'}
              borderColor="#2a2a2a"
              border="1px solid"
              _hover={{ bg: viewMode === 'list' ? '#1ed760' : '#2a2a2a' }}
              onClick={() => setViewMode('list')}
            >
              All Holdings
            </Button>
          </HStack>
        </VStack>
      </Container>

      {/* Holdings Grid */}
      <Container maxW="7xl" pb={20}>
        {viewMode === 'sectors' ? (
          <VStack spacing={12} align="stretch">
            {groupAssetsBySector(filteredAssets).map(([sectorName, sectorAssets]) => {
              const sectorPerformance = sectorAssets.reduce((sum, asset) => sum + (asset.totalChangePercent || 0), 0) / sectorAssets.length
              const SectorIcon = getSectorIcon(sectorName)

              return (
                <Box key={sectorName}>
                  {/* Sector Header */}
                  <Card
                    bg="linear-gradient(135deg, #1a1a1a 0%, #0d3d2b 100%)"
                    borderRadius="xl"
                    border="2px solid"
                    borderColor="#1DB954"
                    mb={6}
                    p={6}
                  >
                    <Flex justify="space-between" align="center" flexWrap="wrap" gap={4}>
                      <HStack spacing={4}>
                        <Icon as={SectorIcon} color="#1DB954" boxSize={8} />
                        <VStack align="start" spacing={0}>
                          <Heading size="lg" color="white">
                            {sectorName}
                          </Heading>
                          <Text color="gray.400" fontSize="sm">
                            {sectorAssets.length} {sectorAssets.length === 1 ? 'holding' : 'holdings'}
                          </Text>
                        </VStack>
                      </HStack>
                      <VStack align="end" spacing={0}>
                        <Text color="gray.400" fontSize="sm">Avg. Performance</Text>
                        <Text
                          fontSize="3xl"
                          fontWeight="bold"
                          color={sectorPerformance >= 0 ? 'green.400' : 'red.400'}
                        >
                          {sectorPerformance >= 0 ? '+' : ''}{sectorPerformance.toFixed(2)}%
                        </Text>
                      </VStack>
                    </Flex>
                  </Card>

                  {/* Sector Holdings */}
                  <Grid
                    templateColumns={{
                      base: "1fr",
                      md: "repeat(2, 1fr)",
                      lg: "repeat(3, 1fr)"
                    }}
                    gap={6}
                  >
                    {sectorAssets.map((asset, index) => (
                      <Card
                        key={index}
                        bg="#1a1a1a"
                        borderRadius="xl"
                        border="1px solid"
                        borderColor={
                          asset.totalChangePercent > 0 ? 'green.700' :
                          asset.totalChangePercent < 0 ? 'red.700' :
                          '#2a2a2a'
                        }
                        _hover={{
                          transform: 'translateY(-4px)',
                          boxShadow: '0 8px 24px rgba(29, 185, 84, 0.2)',
                          borderColor: '#1DB954'
                        }}
                        transition="all 0.3s"
                      >
                        <CardHeader>
                          <Flex justify="space-between" align="start">
                            <VStack align="start" spacing={1} flex="1">
                              <Tooltip label={asset.company} placement="top">
                                <Heading size="md" color="white" noOfLines={1}>
                                  {asset.symbol}
                                </Heading>
                              </Tooltip>
                              <Text fontSize="sm" color="gray.400" noOfLines={1}>
                                {asset.company}
                              </Text>
                            </VStack>
                            {asset.totalChangePercent !== null && (
                              <Badge
                                colorScheme={asset.totalChangePercent >= 0 ? 'green' : 'red'}
                                variant="solid"
                                px={3}
                                py={1}
                                borderRadius="full"
                                fontSize="sm"
                              >
                                {asset.totalChangePercent >= 0 ? '+' : ''}
                                {asset.totalChangePercent.toFixed(2)}%
                              </Badge>
                            )}
                          </Flex>
                        </CardHeader>
                        <CardBody pt={2}>
                          <VStack spacing={4} align="stretch">
                            {/* Performance Since Inception */}
                            {asset.totalChangePercent !== null && (
                              <Box
                                bg={asset.totalChangePercent >= 0 ? 'rgba(72, 187, 120, 0.1)' : 'rgba(245, 101, 101, 0.1)'}
                                p={3}
                                borderRadius="md"
                              >
                                <Text fontSize="xs" color="gray.400" mb={1}>Performance Since Inception</Text>
                                <HStack justify="space-between">
                                  <HStack spacing={1}>
                                    <Icon
                                      as={asset.totalChangePercent >= 0 ? FaArrowUp : FaArrowDown}
                                      color={asset.totalChangePercent >= 0 ? 'green.400' : 'red.400'}
                                      boxSize={4}
                                    />
                                    <Text
                                      fontSize="xl"
                                      fontWeight="bold"
                                      color={asset.totalChangePercent >= 0 ? 'green.400' : 'red.400'}
                                    >
                                      {formatCurrency(asset.totalChange)}
                                    </Text>
                                  </HStack>
                                </HStack>
                              </Box>
                            )}

                            {/* Current Price */}
                            {asset.priceDetails && (
                              <Box>
                                <Flex justify="space-between" align="center" mb={2}>
                                  <HStack spacing={2}>
                                    <Icon as={FaDollarSign} color="#1DB954" boxSize={4} />
                                    <Text fontSize="sm" color="gray.400">Current Price</Text>
                                  </HStack>
                                  <Text fontSize="2xl" fontWeight="bold" color="white">
                                    {formatCurrency(asset.priceDetails.currentPrice)}
                                  </Text>
                                </Flex>
                                {asset.inceptionPrice && (
                                  <Flex justify="space-between" fontSize="sm" color="gray.500">
                                    <Text>Inception Price:</Text>
                                    <Text>{formatCurrency(asset.inceptionPrice)}</Text>
                                  </Flex>
                                )}
                              </Box>
                            )}

                            <Divider borderColor="#2a2a2a" />

                            {/* Price Range */}
                            {asset.priceDetails && (
                              <SimpleGrid columns={2} spacing={3}>
                                <Box>
                                  <Text fontSize="xs" color="gray.500" mb={1}>High</Text>
                                  <Text fontSize="sm" fontWeight="medium" color="green.400">
                                    {formatCurrency(asset.priceDetails.highPrice)}
                                  </Text>
                                </Box>
                                <Box>
                                  <Text fontSize="xs" color="gray.500" mb={1}>Low</Text>
                                  <Text fontSize="sm" fontWeight="medium" color="red.400">
                                    {formatCurrency(asset.priceDetails.lowPrice)}
                                  </Text>
                                </Box>
                                <Box>
                                  <Text fontSize="xs" color="gray.500" mb={1}>Open</Text>
                                  <Text fontSize="sm" color="gray.300">
                                    {formatCurrency(asset.priceDetails.openPrice)}
                                  </Text>
                                </Box>
                                <Box>
                                  <Text fontSize="xs" color="gray.500" mb={1}>Prev Close</Text>
                                  <Text fontSize="sm" color="gray.300">
                                    {formatCurrency(asset.priceDetails.previousClose)}
                                  </Text>
                                </Box>
                              </SimpleGrid>
                            )}

                            <Divider borderColor="#2a2a2a" />

                            {/* Investment Notes */}
                            <Box>
                              <HStack spacing={2} mb={2}>
                                <Icon as={FaChartLine} color="#1DB954" boxSize={3} />
                                <Text fontSize="xs" color="gray.500" fontWeight="medium">Investment Thesis</Text>
                              </HStack>
                              <Text fontSize="xs" color="gray.400" noOfLines={2}>
                                {asset.notes}
                              </Text>
                            </Box>

                            {/* Last Updated */}
                            {asset.priceDetails && (
                              <HStack spacing={2} pt={2}>
                                <Icon as={FaClock} color="gray.500" boxSize={3} />
                                <Text fontSize="xs" color="gray.500">
                                  Updated: {formatDate(asset.priceDetails.lastUpdated)}
                                </Text>
                              </HStack>
                            )}
                          </VStack>
                        </CardBody>
                      </Card>
                    ))}
                  </Grid>
                </Box>
              )
            })}
          </VStack>
        ) : (
          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)"
            }}
            gap={6}
          >
            {filteredAssets.map((asset, index) => (
            <Card
              key={index}
              bg="#1a1a1a"
              borderRadius="xl"
              border="1px solid"
              borderColor={
                asset.totalChangePercent > 0 ? 'green.700' :
                asset.totalChangePercent < 0 ? 'red.700' :
                '#2a2a2a'
              }
              _hover={{
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 24px rgba(29, 185, 84, 0.2)',
                borderColor: '#1DB954'
              }}
              transition="all 0.3s"
            >
              <CardHeader>
                <Flex justify="space-between" align="start">
                  <VStack align="start" spacing={1} flex="1">
                    <Tooltip label={asset.company} placement="top">
                      <Heading size="md" color="white" noOfLines={1}>
                        {asset.symbol}
                      </Heading>
                    </Tooltip>
                    <Text fontSize="sm" color="gray.400" noOfLines={1}>
                      {asset.company}
                    </Text>
                  </VStack>
                  {asset.totalChangePercent !== null && (
                    <Badge
                      colorScheme={asset.totalChangePercent >= 0 ? 'green' : 'red'}
                      variant="solid"
                      px={3}
                      py={1}
                      borderRadius="full"
                      fontSize="sm"
                    >
                      {asset.totalChangePercent >= 0 ? '+' : ''}
                      {asset.totalChangePercent.toFixed(2)}%
                    </Badge>
                  )}
                </Flex>
              </CardHeader>
              <CardBody pt={2}>
                <VStack spacing={4} align="stretch">
                  {/* Performance Since Inception */}
                  {asset.totalChangePercent !== null && (
                    <Box
                      bg={asset.totalChangePercent >= 0 ? 'rgba(72, 187, 120, 0.1)' : 'rgba(245, 101, 101, 0.1)'}
                      p={3}
                      borderRadius="md"
                    >
                      <Text fontSize="xs" color="gray.400" mb={1}>Performance Since Inception</Text>
                      <HStack justify="space-between">
                        <HStack spacing={1}>
                          <Icon
                            as={asset.totalChangePercent >= 0 ? FaArrowUp : FaArrowDown}
                            color={asset.totalChangePercent >= 0 ? 'green.400' : 'red.400'}
                            boxSize={4}
                          />
                          <Text
                            fontSize="xl"
                            fontWeight="bold"
                            color={asset.totalChangePercent >= 0 ? 'green.400' : 'red.400'}
                          >
                            {formatCurrency(asset.totalChange)}
                          </Text>
                        </HStack>
                      </HStack>
                    </Box>
                  )}

                  {/* Current Price */}
                  {asset.priceDetails && (
                    <Box>
                      <Flex justify="space-between" align="center" mb={2}>
                        <HStack spacing={2}>
                          <Icon as={FaDollarSign} color="#1DB954" boxSize={4} />
                          <Text fontSize="sm" color="gray.400">Current Price</Text>
                        </HStack>
                        <Text fontSize="2xl" fontWeight="bold" color="white">
                          {formatCurrency(asset.priceDetails.currentPrice)}
                        </Text>
                      </Flex>
                      {asset.inceptionPrice && (
                        <Flex justify="space-between" fontSize="sm" color="gray.500">
                          <Text>Inception Price:</Text>
                          <Text>{formatCurrency(asset.inceptionPrice)}</Text>
                        </Flex>
                      )}
                    </Box>
                  )}

                  <Divider borderColor="#2a2a2a" />

                  {/* Price Range */}
                  {asset.priceDetails && (
                    <SimpleGrid columns={2} spacing={3}>
                      <Box>
                        <Text fontSize="xs" color="gray.500" mb={1}>High</Text>
                        <Text fontSize="sm" fontWeight="medium" color="green.400">
                          {formatCurrency(asset.priceDetails.highPrice)}
                        </Text>
                      </Box>
                      <Box>
                        <Text fontSize="xs" color="gray.500" mb={1}>Low</Text>
                        <Text fontSize="sm" fontWeight="medium" color="red.400">
                          {formatCurrency(asset.priceDetails.lowPrice)}
                        </Text>
                      </Box>
                      <Box>
                        <Text fontSize="xs" color="gray.500" mb={1}>Open</Text>
                        <Text fontSize="sm" color="gray.300">
                          {formatCurrency(asset.priceDetails.openPrice)}
                        </Text>
                      </Box>
                      <Box>
                        <Text fontSize="xs" color="gray.500" mb={1}>Prev Close</Text>
                        <Text fontSize="sm" color="gray.300">
                          {formatCurrency(asset.priceDetails.previousClose)}
                        </Text>
                      </Box>
                    </SimpleGrid>
                  )}

                  <Divider borderColor="#2a2a2a" />

                  {/* Investment Notes */}
                  <Box>
                    <HStack spacing={2} mb={2}>
                      <Icon as={FaChartLine} color="#1DB954" boxSize={3} />
                      <Text fontSize="xs" color="gray.500" fontWeight="medium">Investment Thesis</Text>
                    </HStack>
                    <Text fontSize="xs" color="gray.400" noOfLines={2}>
                      {asset.notes}
                    </Text>
                  </Box>

                  {/* Last Updated */}
                  {asset.priceDetails && (
                    <HStack spacing={2} pt={2}>
                      <Icon as={FaClock} color="gray.500" boxSize={3} />
                      <Text fontSize="xs" color="gray.500">
                        Updated: {formatDate(asset.priceDetails.lastUpdated)}
                      </Text>
                    </HStack>
                  )}
                </VStack>
              </CardBody>
            </Card>
          ))}
          </Grid>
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
              Price data is updated daily and for informational purposes only. Not investment advice.
              Past performance does not guarantee future results.
            </Text>
          </VStack>
        </Container>
      </Box>
    </Box>
  )
}

export default PortfolioPerformance
