import React, { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import apiService from './services/api'
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Grid,
  GridItem,
  Card,
  CardBody,
  CardHeader,
  Badge,
  Divider,
  Icon,
  useColorModeValue,
  SimpleGrid,
  Flex,
  Image,
  Stack,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Progress,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  List,
  ListItem,
  ListIcon,
  useDisclosure,
  Wrap,
  WrapItem,
  Link,
  Tooltip,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  IconButton,
  Spinner,
  Center
} from '@chakra-ui/react'
import {
  FaChartLine,
  FaBitcoin,
  FaShieldAlt,
  FaRocket,
  FaDollarSign,
  FaArrowUp,
  FaCogs,
  FaHeartbeat,
  FaGlobe,
  FaShoppingCart,
  FaBolt,
  FaRobot,
  FaChartPie,
  FaCalendarAlt,
  FaUsers,
  FaAward,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaBars,
  FaArrowDown,
  FaCrown,
  FaNewspaper
} from 'react-icons/fa'
import { Link as RouterLink } from 'react-router-dom'

// Eager load lightweight pages
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import RiskDisclosures from './pages/RiskDisclosures'
import NewsHub from './pages/NewsHub'

// Lazy load pages with large datasets for better performance
const PulsePage = lazy(() => import('./pages/PulsePage'))
const PortfolioPerformance = lazy(() => import('./pages/PortfolioPerformance'))
const EntrepreneurNews = lazy(() => import('./pages/EntrepreneurNews'))
const CoinTelegraphNews = lazy(() => import('./pages/CoinTelegraphNews'))
const HackerNoonFinance = lazy(() => import('./pages/HackerNoonFinance'))
const LinkedInNews = lazy(() => import('./pages/LinkedInNews'))
const YahooGainers = lazy(() => import('./pages/YahooGainers'))
const AIPredictions = lazy(() => import('./pages/AIPredictions'))

// Loading fallback component for lazy-loaded pages
function PageLoadingFallback() {
  return (
    <Box minH="100vh" bg="#191414">
      <Center h="100vh">
        <VStack spacing={4}>
          <Spinner size="xl" color="#1DB954" thickness="4px" />
          <Text color="gray.300" fontSize="lg">Loading...</Text>
        </VStack>
      </Center>
    </Box>
  )
}

// Fund categories based on CSV analysis
const fundCategories = [
  {
    id: 'tech-ai',
    name: 'Technology & AI Infrastructure',
    icon: FaRobot,
    color: 'tech.500',
    percentage: 35,
    description: 'Leading technology companies driving AI revolution and digital transformation',
    keyHoldings: [
      { symbol: 'NVDA', name: 'NVIDIA Corporation', weight: '8.5%', note: 'AI GPU leader, exponential growth' },
      { symbol: 'MSFT', name: 'Microsoft Corporation', weight: '6.2%', note: 'Azure cloud dominance, OpenAI partnership' },
      { symbol: 'GOOGL', name: 'Alphabet Inc.', weight: '5.8%', note: 'AI leadership, advertising recovery' },
      { symbol: 'AAPL', name: 'Apple Inc.', weight: '5.5%', note: 'Ecosystem moat, strong cash flow' },
      { symbol: 'META', name: 'Meta Platforms', weight: '4.2%', note: 'VR/AR investments, efficiency gains' },
      { symbol: 'AMZN', name: 'Amazon.com', weight: '4.8%', note: 'AWS dominance, e-commerce recovery' }
    ]
  },
  {
    id: 'semiconductors',
    name: 'Semiconductors & Hardware',
    icon: FaCogs,
    color: 'tech.500',
    percentage: 15,
    description: 'Critical semiconductor supply chain and hardware infrastructure',
    keyHoldings: [
      { symbol: 'TSM', name: 'Taiwan Semiconductor', weight: '3.2%', note: 'Global chip manufacturing leader' },
      { symbol: 'ASML', name: 'ASML Holding', weight: '2.8%', note: 'EUV lithography monopoly' },
      { symbol: 'AVGO', name: 'Broadcom Inc.', weight: '2.5%', note: 'AI + software integration' },
      { symbol: 'MU', name: 'Micron Technology', weight: '2.1%', note: 'Memory chips, AI data centers' },
      { symbol: 'AMAT', name: 'Applied Materials', weight: '1.9%', note: 'Semiconductor equipment leader' },
      { symbol: 'QCOM', name: 'QUALCOMM', weight: '2.5%', note: 'Mobile + AI edge chips' }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Biotechnology',
    icon: FaHeartbeat,
    color: 'healthcare.500',
    percentage: 12,
    description: 'Innovation in medicine, pharmaceuticals, and medical devices',
    keyHoldings: [
      { symbol: 'LLY', name: 'Eli Lilly', weight: '2.8%', note: 'Obesity drug boom, innovation leader' },
      { symbol: 'NVO', name: 'Novo Nordisk', weight: '2.5%', note: 'Diabetes/obesity market leader' },
      { symbol: 'JNJ', name: 'Johnson & Johnson', weight: '2.2%', note: 'Diversified healthcare + dividends' },
      { symbol: 'UNH', name: 'UnitedHealth Group', weight: '2.1%', note: 'Health insurance leader' },
      { symbol: 'PFE', name: 'Pfizer Inc.', weight: '1.4%', note: 'Post-COVID reset, pipeline' },
      { symbol: 'ABBV', name: 'AbbVie Inc.', weight: '2.0%', note: 'Immunology franchise strength' }
    ]
  },
  {
    id: 'financials',
    name: 'Financial Services',
    icon: FaDollarSign,
    color: 'finance.500',
    percentage: 10,
    description: 'Banking, insurance, and financial infrastructure',
    keyHoldings: [
      { symbol: 'JPM', name: 'JPMorgan Chase', weight: '2.5%', note: 'Best-in-class US bank' },
      { symbol: 'GS', name: 'Goldman Sachs', weight: '1.8%', note: 'Investment banking leader' },
      { symbol: 'BAC', name: 'Bank of America', weight: '1.7%', note: 'Rate-sensitive earnings' },
      { symbol: 'WFC', name: 'Wells Fargo', weight: '1.5%', note: 'Efficiency improvements' },
      { symbol: 'COF', name: 'Capital One', weight: '1.2%', note: 'Fintech integration' },
      { symbol: 'V', name: 'Visa Inc.', weight: '1.3%', note: 'Payments network moat' }
    ]
  },
  {
    id: 'crypto',
    name: 'Cryptocurrency & Digital Assets',
    icon: FaBitcoin,
    color: 'crypto.500',
    percentage: 8,
    description: 'Digital assets and blockchain infrastructure',
    keyHoldings: [
      { symbol: 'BTC', name: 'Bitcoin', weight: '3.0%', note: 'Digital gold, store of value' },
      { symbol: 'ETH', name: 'Ethereum', weight: '2.5%', note: 'Smart contract platform' },
      { symbol: 'IBIT', name: 'iShares Bitcoin Trust', weight: '1.2%', note: 'Spot Bitcoin ETF' },
      { symbol: 'FBTC', name: 'Fidelity Bitcoin ETF', weight: '0.8%', note: 'Institutional adoption' },
      { symbol: 'SOL', name: 'Solana', weight: '0.5%', note: 'High-speed blockchain' }
    ]
  },
  {
    id: 'consumer',
    name: 'Consumer & Retail',
    icon: FaShoppingCart,
    color: 'consumer.500',
    percentage: 8,
    description: 'Consumer staples and discretionary retail',
    keyHoldings: [
      { symbol: 'WMT', name: 'Walmart Inc.', weight: '1.8%', note: 'E-commerce transformation' },
      { symbol: 'COST', name: 'Costco Wholesale', weight: '1.6%', note: 'Membership model strength' },
      { symbol: 'MCD', name: 'McDonald\'s', weight: '1.4%', note: 'Global fast-food leader' },
      { symbol: 'KO', name: 'Coca-Cola', weight: '1.2%', note: 'Brand strength, dividends' },
      { symbol: 'PEP', name: 'PepsiCo', weight: '1.0%', note: 'Snacks + beverages' },
      { symbol: 'PG', name: 'Procter & Gamble', weight: '1.0%', note: 'Consumer staple leader' }
    ]
  },
  {
    id: 'energy',
    name: 'Energy & Commodities',
    icon: FaBolt,
    color: 'energy.500',
    percentage: 7,
    description: 'Energy transition and commodity exposure',
    keyHoldings: [
      { symbol: 'NEE', name: 'NextEra Energy', weight: '1.5%', note: 'Clean energy leader' },
      { symbol: 'XOM', name: 'Exxon Mobil', weight: '1.2%', note: 'Oil major, dividends' },
      { symbol: 'CVX', name: 'Chevron', weight: '1.1%', note: 'Integrated oil company' },
      { symbol: 'ALB', name: 'Albemarle', weight: '1.0%', note: 'Lithium leader, EV tailwind' },
      { symbol: 'FCX', name: 'Freeport-McMoRan', weight: '0.9%', note: 'Copper, electrification' },
      { symbol: 'GLD', name: 'SPDR Gold Shares', weight: '1.3%', note: 'Inflation hedge' }
    ]
  },
  {
    id: 'international',
    name: 'International & Emerging Markets',
    icon: FaGlobe,
    color: 'brand.500',
    percentage: 5,
    description: 'Global diversification and emerging market exposure',
    keyHoldings: [
      { symbol: 'BABA', name: 'Alibaba Group', weight: '1.2%', note: 'China e-commerce rebound' },
      { symbol: 'TCEHY', name: 'Tencent Holdings', weight: '1.1%', note: 'Chinese tech leader' },
      { symbol: 'TSM', name: 'Taiwan Semiconductor', weight: '0.8%', note: 'Taiwan exposure' },
      { symbol: 'ASML', name: 'ASML Holding', weight: '0.9%', note: 'Dutch tech leader' },
      { symbol: 'SAP', name: 'SAP SE', weight: '0.5%', note: 'European software' },
      { symbol: 'NVO', name: 'Novo Nordisk', weight: '0.5%', note: 'Danish pharma' }
    ]
  }
]

// Fund performance metrics
const fundMetrics = {
  totalAssets: 229,
  averageReturn: 0.0, // New fund, no historical returns yet
  sharpeRatio: 0.0, // New fund, no historical data
  maxDrawdown: 0.0, // New fund, no historical drawdowns
  volatility: 0.0, // New fund, no historical volatility
  beta: 0.0, // New fund, no historical beta
  inceptionDate: '2025-10-07',
  expenseRatio: 0.75,
  minimumInvestment: 10000,
  managementFee: 0.65,
  performanceFee: 15.0
}

// Fund Details - Prominently displayed information
const fundDetails = {
  inceptionDate: 'October 7, 2025',
  minimumInvestment: '$10,000',
  managementFee: '0.65%',
  performanceFee: '15%',
  expenseRatio: '0.75%'
}

// Risk factors
const riskFactors = [
  {
    category: 'Market Risk',
    description: 'General market volatility and economic downturns can impact fund performance',
    severity: 'Medium'
  },
  {
    category: 'Technology Risk',
    description: 'High concentration in technology sector exposes fund to sector-specific risks',
    severity: 'High'
  },
  {
    category: 'Cryptocurrency Risk',
    description: 'Digital assets are highly volatile and subject to regulatory uncertainty',
    severity: 'High'
  },
  {
    category: 'International Risk',
    description: 'Foreign investments subject to currency fluctuations and geopolitical risks',
    severity: 'Medium'
  },
  {
    category: 'Liquidity Risk',
    description: 'Some holdings may be difficult to sell quickly without price impact',
    severity: 'Low'
  }
]

function HomePage() {
  const { isOpen: isMobileMenuOpen, onOpen: onMobileMenuOpen, onClose: onMobileMenuClose } = useDisclosure()
  const [portfolioStats, setPortfolioStats] = useState({})

  const cardBg = useColorModeValue('white', '#1a1a1a')
  const borderColor = useColorModeValue('gray.200', '#2a2a2a')
  const textPrimary = useColorModeValue('gray.800', 'white')
  const textSecondary = useColorModeValue('gray.600', 'gray.300')
  const textMuted = useColorModeValue('gray.500', 'gray.400')
  const headingColor = useColorModeValue('gray.800', 'white')

  useEffect(() => {
    // Load real portfolio data from API endpoint with error handling
    apiService.getCurrentAssetPrices()
      .then(data => {
        // Calculate real portfolio statistics
        const totalAssets = data.length
        const gainers = data.filter(a => a.priceDetails && a.priceDetails.percentChange > 0).length
        const losers = data.filter(a => a.priceDetails && a.priceDetails.percentChange < 0).length
        const avgChange = data.reduce((sum, a) => sum + (a.priceDetails?.percentChange || 0), 0) / totalAssets

        // Get top and bottom performers
        const sorted = [...data].filter(a => a.priceDetails).sort((a, b) => b.priceDetails.percentChange - a.priceDetails.percentChange)

        // Calculate total portfolio value
        const totalValue = data.reduce((sum, a) => sum + (a.priceDetails?.currentPrice || 0), 0)

        setPortfolioStats({
          totalAssets,
          gainers,
          losers,
          avgChange,
          totalValue,
          topGainer: sorted[0],
          topLoser: sorted[sorted.length - 1]
        })
      })
      .catch(error => {
        console.error('Error loading portfolio data:', error)
        // Set fallback data to prevent UI crashes
        setPortfolioStats({
          totalAssets: 0,
          gainers: 0,
          losers: 0,
          avgChange: 0,
          totalValue: 0,
          topGainer: null,
          topLoser: null
        })
      })
  }, [])

  return (
    <Box minH="100vh" bg="#191414">
      {/* Header */}
      <Box bg="#121212" borderBottom="1px solid" borderColor="#2a2a2a" py={4}>
        <Container maxW="7xl">
          <Flex justify="space-between" align="center">
            <HStack spacing={4}>
              <Heading size="lg" color="#1DB954">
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
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as="a"
                href="https://tidycal.com/benvspak/investment-consultation"
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule Meeting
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
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as="a"
                href="https://tidycal.com/benvspak/investment-consultation"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onMobileMenuClose}
                w="full"
              >
                Schedule Meeting
              </Button>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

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
              Market Intelligence & Data Platform
            </Heading>
            <Text fontSize="xl" color="gray.300" maxW="4xl">
              Daily asset tracking and curated market insights powered by advanced data aggregation
            </Text>
            <Text fontSize="md" color="gray.400" maxW="3xl">
              Tracking {portfolioStats.totalAssets || 229} assets across global markets with daily price updates
              and aggregating news from 4+ premium sources for actionable investment intelligence
            </Text>
          </VStack>
        </VStack>
      </Container>

      {/* Platform Capabilities */}
      <Container maxW="7xl" pb={8}>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Tracked Assets</StatLabel>
                <StatNumber color="#1DB954" fontSize="3xl">{portfolioStats.totalAssets || 229}</StatNumber>
                <StatHelpText color="gray.400">
                  Daily price updates
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Market Coverage</StatLabel>
                <StatNumber color="#1DB954" fontSize="3xl">8</StatNumber>
                <StatHelpText color="gray.400">
                  Major sectors tracked
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">News Sources</StatLabel>
                <StatNumber color="#1DB954" fontSize="3xl">4+</StatNumber>
                <StatHelpText color="gray.400">
                  Curated intelligence feeds
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Update Frequency</StatLabel>
                <StatNumber color="#1DB954" fontSize="3xl">Daily</StatNumber>
                <StatHelpText color="gray.400">
                  Fresh market data
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Tracked Assets Overview */}
      <Container maxW="7xl" py={12}>
        <VStack spacing={8}>
          <VStack spacing={3} textAlign="center">
            <Heading size="xl" color="white">
              Comprehensive Asset Tracking
            </Heading>
            <Text fontSize="md" color="gray.400" maxW="3xl">
              Daily monitoring of {portfolioStats.totalAssets || 249} assets spanning 12+ strategic market sectors
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6} w="full">
            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#1DB954">
              <CardBody>
                <VStack spacing={3}>
                  <Icon as={FaRobot} boxSize={10} color="#1DB954" />
                  <Text fontWeight="bold" color="white" fontSize="lg">Tech & AI</Text>
                  <Text fontSize="3xl" fontWeight="bold" color="#1DB954">40+</Text>
                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    NVDA, MSFT, GOOGL, META, AMZN, and AI infrastructure
                  </Text>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardBody>
                <VStack spacing={3}>
                  <Icon as={FaCogs} boxSize={10} color="blue.400" />
                  <Text fontWeight="bold" color="white" fontSize="lg">Semiconductors</Text>
                  <Text fontSize="3xl" fontWeight="bold" color="blue.400">25+</Text>
                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    SOXX, SMH, TSM, AVGO - Critical chip supply chain
                  </Text>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardBody>
                <VStack spacing={3}>
                  <Icon as={FaBitcoin} boxSize={10} color="orange.400" />
                  <Text fontWeight="bold" color="white" fontSize="lg">Crypto & Digital</Text>
                  <Text fontSize="3xl" fontWeight="bold" color="orange.400">15+</Text>
                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    IBIT, FBTC, ETHA, COIN - Bitcoin & Ethereum ETFs
                  </Text>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardBody>
                <VStack spacing={3}>
                  <Icon as={FaHeartbeat} boxSize={10} color="purple.400" />
                  <Text fontWeight="bold" color="white" fontSize="lg">Healthcare</Text>
                  <Text fontSize="3xl" fontWeight="bold" color="purple.400">25+</Text>
                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    LLY, NVO, CRSP - Pharma, biotech & gene editing
                  </Text>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardBody>
                <VStack spacing={3}>
                  <Icon as={FaDollarSign} boxSize={10} color="green.400" />
                  <Text fontWeight="bold" color="white" fontSize="lg">Financials</Text>
                  <Text fontSize="3xl" fontWeight="bold" color="green.400">20+</Text>
                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    JPM, V, MA, SOFI - Banking & fintech innovation
                  </Text>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardBody>
                <VStack spacing={3}>
                  <Icon as={FaShieldAlt} boxSize={10} color="yellow.400" />
                  <Text fontWeight="bold" color="white" fontSize="lg">Energy & Nuclear</Text>
                  <Text fontSize="3xl" fontWeight="bold" color="yellow.400">15+</Text>
                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    CCJ, URA, XOM, CVX - Uranium & oil majors
                  </Text>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardBody>
                <VStack spacing={3}>
                  <Icon as={FaShoppingCart} boxSize={10} color="pink.400" />
                  <Text fontWeight="bold" color="white" fontSize="lg">Consumer & Retail</Text>
                  <Text fontSize="3xl" fontWeight="bold" color="pink.400">25+</Text>
                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    COST, WMT, KO, PEP - Defensive consumer staples
                  </Text>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardBody>
                <VStack spacing={3}>
                  <Icon as={FaBolt} boxSize={10} color="cyan.400" />
                  <Text fontWeight="bold" color="white" fontSize="lg">Water Resources</Text>
                  <Text fontSize="3xl" fontWeight="bold" color="cyan.400">15+</Text>
                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    XYL, AWK, PHO - Critical water infrastructure
                  </Text>
                </VStack>
              </CardBody>
            </Card>
          </SimpleGrid>

          <Button
            size="lg"
            bg="#1DB954"
            color="white"
            rightIcon={<FaExternalLinkAlt />}
            _hover={{ bg: "#1ed760" }}
            as={RouterLink}
            to="/pulse"
          >
            View All Tracked Assets
          </Button>
        </VStack>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Scraped Data & Intelligence */}
      <Container maxW="7xl" py={12}>
        <VStack spacing={8}>
          <VStack spacing={3} textAlign="center">
            <Heading size="xl" color="white">
              Curated Market Intelligence
            </Heading>
            <Text fontSize="md" color="gray.400" maxW="3xl">
              Aggregated news and insights from premium sources, filtered for relevance and actionability
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="full">
            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardHeader>
                <HStack spacing={3}>
                  <Icon as={FaChartLine} boxSize={6} color="#1DB954" />
                  <Heading size="md" color="white">Entrepreneur Magazine</Heading>
                </HStack>
              </CardHeader>
              <CardBody>
                <VStack align="start" spacing={3}>
                  <Text color="gray.300" fontSize="sm">
                    Latest entrepreneurship insights, startup stories, and business strategies
                  </Text>
                  <HStack spacing={4}>
                    <Badge colorScheme="green" fontSize="sm">266+ Articles</Badge>
                  </HStack>
                  <Button
                    size="sm"
                    variant="outline"
                    borderColor="#1DB954"
                    color="#1DB954"
                    _hover={{ bg: "#1DB954", color: "white" }}
                    as={RouterLink}
                    to="/news/entrepreneur"
                    w="full"
                  >
                    Read Articles
                  </Button>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardHeader>
                <HStack spacing={3}>
                  <Icon as={FaBitcoin} boxSize={6} color="orange.400" />
                  <Heading size="md" color="white">CoinTelegraph</Heading>
                </HStack>
              </CardHeader>
              <CardBody>
                <VStack align="start" spacing={3}>
                  <Text color="gray.300" fontSize="sm">
                    Cryptocurrency, blockchain news, and Web3 market developments
                  </Text>
                  <HStack spacing={4}>
                    <Badge colorScheme="orange" fontSize="sm">315+ Articles</Badge>
                  </HStack>
                  <Button
                    size="sm"
                    variant="outline"
                    borderColor="#1DB954"
                    color="#1DB954"
                    _hover={{ bg: "#1DB954", color: "white" }}
                    as={RouterLink}
                    to="/news/cointelegraph"
                    w="full"
                  >
                    Read Articles
                  </Button>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardHeader>
                <HStack spacing={3}>
                  <Icon as={FaChartPie} boxSize={6} color="purple.400" />
                  <Heading size="md" color="white">HackerNoon Finance</Heading>
                </HStack>
              </CardHeader>
              <CardBody>
                <VStack align="start" spacing={3}>
                  <Text color="gray.300" fontSize="sm">
                    Fintech insights, financial technology trends, and startup funding stories
                  </Text>
                  <HStack spacing={4}>
                    <Badge colorScheme="purple" fontSize="sm">234+ Articles</Badge>
                  </HStack>
                  <Button
                    size="sm"
                    variant="outline"
                    borderColor="#1DB954"
                    color="#1DB954"
                    _hover={{ bg: "#1DB954", color: "white" }}
                    as={RouterLink}
                    to="/news/hackernoon-finance"
                    w="full"
                  >
                    Read Articles
                  </Button>
                </VStack>
              </CardBody>
            </Card>

            <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
              <CardHeader>
                <HStack spacing={3}>
                  <Icon as={FaUsers} boxSize={6} color="blue.400" />
                  <Heading size="md" color="white">LinkedIn News</Heading>
                </HStack>
              </CardHeader>
              <CardBody>
                <VStack align="start" spacing={3}>
                  <Text color="gray.300" fontSize="sm">
                    Business and technology news curated from LinkedIn industry insights
                  </Text>
                  <HStack spacing={4}>
                    <Badge colorScheme="blue" fontSize="sm">1,436+ Articles</Badge>
                  </HStack>
                  <Button
                    size="sm"
                    variant="outline"
                    borderColor="#1DB954"
                    color="#1DB954"
                    _hover={{ bg: "#1DB954", color: "white" }}
                    as={RouterLink}
                    to="/news/linkedin"
                    w="full"
                  >
                    Read Articles
                  </Button>
                </VStack>
              </CardBody>
            </Card>
          </SimpleGrid>

          <Button
            size="lg"
            bg="#1DB954"
            color="white"
            rightIcon={<FaExternalLinkAlt />}
            _hover={{ bg: "#1ed760" }}
            as={RouterLink}
            to="/news"
          >
            Explore All News Sources
          </Button>
        </VStack>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Phase 1: New Analysis Features */}
      <Container maxW="7xl" py={12}>
        <VStack spacing={8}>
          <VStack spacing={3} textAlign="center">
            <Heading size="xl" color="white">
              Advanced Market Analysis
            </Heading>
            <Text fontSize="md" color="gray.400" maxW="3xl">
              New AI-powered analysis tools to help you make informed investment decisions
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 1 }} spacing={6} w="full">

            <Card bg="linear-gradient(135deg, #1a1a1a 0%, #2d1b69 100%)" borderRadius="xl" border="2px solid" borderColor="#FFD700">
              <CardBody>
                <VStack spacing={4}>
                  <HStack spacing={2}>
                    <Icon as={FaRobot} boxSize={10} color="#FFD700" />
                    <Icon as={FaCrown} boxSize={6} color="#FFD700" />
                  </HStack>
                  <Heading size="md" color="white">AI Price Predictions</Heading>
                  <Text color="gray.300" fontSize="sm" textAlign="center">
                    Premium AI-powered price predictions combining momentum patterns and technical analysis
                  </Text>
                  <VStack spacing={2} w="full">
                    <Badge colorScheme="yellow" variant="solid" fontSize="sm">PREMIUM</Badge>
                    <Button
                      size="sm"
                      bg="#FFD700"
                      color="black"
                      _hover={{ bg: "#FFA500" }}
                      as={RouterLink}
                      to="/ai-predictions"
                      w="full"
                      leftIcon={<FaCrown />}
                    >
                      AI Predictions
                    </Button>
                  </VStack>
                </VStack>
              </CardBody>
            </Card>
          </SimpleGrid>
        </VStack>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Investment Strategy */}
      <Container maxW="7xl" py={12}>
        <VStack spacing={8}>
          <Heading size="xl" color="white" textAlign="center">
            Investment Strategy
          </Heading>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#1DB954" w="full">
            <CardBody>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
                <VStack spacing={3} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaRocket} color="#1DB954" boxSize={8} />
                  <Text color="gray.400" fontSize="sm" textAlign="center">Target Annual Return</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="2xl" textAlign="center">20-25%</Text>
                  <Text color="gray.500" fontSize="xs" textAlign="center">vs. 10-12% for S&P 500</Text>
                </VStack>

                <VStack spacing={3} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaShieldAlt} color="yellow.400" boxSize={8} />
                  <Text color="gray.400" fontSize="sm" textAlign="center">Risk Level</Text>
                  <Text color="yellow.400" fontWeight="bold" fontSize="2xl" textAlign="center">Moderate</Text>
                  <Text color="gray.500" fontSize="xs" textAlign="center">Balanced growth strategy</Text>
                </VStack>

                <VStack spacing={3} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaChartLine} color="#1DB954" boxSize={8} />
                  <Text color="gray.400" fontSize="sm" textAlign="center">Investment Style</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="xl" textAlign="center">Long-Term Growth</Text>
                  <Text color="gray.500" fontSize="xs" textAlign="center">25+ year time horizon</Text>
                </VStack>

                <VStack spacing={3} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaAward} color="#1DB954" boxSize={8} />
                  <Text color="gray.400" fontSize="sm" textAlign="center">Target Alpha</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="2xl" textAlign="center">+10-15%</Text>
                  <Text color="gray.500" fontSize="xs" textAlign="center">Market outperformance</Text>
                </VStack>
              </SimpleGrid>
            </CardBody>
          </Card>
        </VStack>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Risk Disclosure */}
      <Container maxW="7xl" py={12}>
        <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="yellow.600">
          <CardBody p={6}>
            <HStack spacing={4} align="start">
              <Icon as={FaExclamationTriangle} color="yellow.400" boxSize={6} mt={1} />
              <VStack align="start" spacing={3}>
                <Text fontWeight="bold" color="white" fontSize="lg">
                  Important Risk Disclosure
                </Text>
                <Text color="gray.300" fontSize="sm">
                  Past performance does not guarantee future results. All investments carry risk of loss.
                  This portfolio includes exposure to volatile sectors including technology, cryptocurrency, and international markets.
                  Suitable only for sophisticated investors who can bear the risk of substantial losses.
                </Text>
                <HStack spacing={4} fontSize="xs" color="gray.400">
                  <Link as={RouterLink} to="/risk-disclosures" color="#1DB954" _hover={{ textDecoration: 'underline' }}>
                    Full Risk Disclosures
                  </Link>
                  <Text>•</Text>
                  <Link as={RouterLink} to="/terms-of-service" color="#1DB954" _hover={{ textDecoration: 'underline' }}>
                    Terms of Service
                  </Link>
                  <Text>•</Text>
                  <Link as={RouterLink} to="/privacy-policy" color="#1DB954" _hover={{ textDecoration: 'underline' }}>
                    Privacy Policy
                  </Link>
                </HStack>
              </VStack>
            </HStack>
          </CardBody>
        </Card>
      </Container>

      {/* CTA Section */}
      <Container maxW="7xl" py={12}>
        <Card bg="#1a1a1a" borderRadius="xl" border="2px solid" borderColor="#1DB954">
          <CardBody p={8}>
            <VStack spacing={6} textAlign="center">
              <VStack spacing={3}>
                <Heading size="lg" color="white">
                  Schedule an Investment Consultation
                </Heading>
                <Text fontSize="md" color="gray.300" maxW="2xl">
                  Discuss your investment goals and learn how Affect.fund can help you
                  build wealth through our professionally managed portfolio.
                </Text>
              </VStack>

              <Button
                size="lg"
                bg="#1DB954"
                color="white"
                leftIcon={<FaUsers />}
                _hover={{ bg: "#1ed760" }}
                px={8}
                py={6}
                fontSize="lg"
                borderRadius="xl"
                as="a"
                href="https://tidycal.com/benvspak/investment-consultation"
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule Meeting
              </Button>

              <Text fontSize="sm" color="gray.400" textAlign="center">
                Minimum investment: $10,000 • Professional portfolio management
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </Container>

      {/* Footer */}
      <Box bg="#121212" py={8} borderTop="1px solid" borderColor="#2a2a2a">
        <Container maxW="7xl">
          <VStack spacing={4}>
            <HStack spacing={6} fontSize="sm" color="gray.400">
              <Link as={RouterLink} to="/privacy-policy" _hover={{ color: "#1DB954" }}>
                Privacy Policy
              </Link>
              <Text>•</Text>
              <Link as={RouterLink} to="/terms-of-service" _hover={{ color: "#1DB954" }}>
                Terms of Service
              </Link>
              <Text>•</Text>
              <Link as={RouterLink} to="/risk-disclosures" _hover={{ color: "#1DB954" }}>
                Risk Disclosures
              </Link>
            </HStack>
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

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <Suspense fallback={<PageLoadingFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pulse" element={<PulsePage />} />
          <Route path="/portfolio" element={<PortfolioPerformance />} />
          <Route path="/news" element={<NewsHub />} />
          <Route path="/news/entrepreneur" element={<EntrepreneurNews />} />
          <Route path="/news/cointelegraph" element={<CoinTelegraphNews />} />
          <Route path="/news/hackernoon-finance" element={<HackerNoonFinance />} />
          <Route path="/news/linkedin" element={<LinkedInNews />} />
          <Route path="/news/yahoo-gainers" element={<YahooGainers />} />
          <Route path="/ai-predictions" element={<AIPredictions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/risk-disclosures" element={<RiskDisclosures />} />
        </Routes>
      </Suspense>
    </Router>
  )
}

export default App
