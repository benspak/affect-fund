import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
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
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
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
  IconButton
} from '@chakra-ui/react'
import {
  FaChartLine,
  FaBitcoin,
  FaBuilding,
  FaShieldAlt,
  FaRocket,
  FaDollarSign,
  FaArrowUp,
  FaGem,
  FaCogs,
  FaHeartbeat,
  FaCoins,
  FaGlobe,
  FaIndustry,
  FaCar,
  FaShoppingCart,
  FaBolt,
  FaDatabase,
  FaRobot,
  FaChartPie,
  FaDownload,
  FaFileAlt,
  FaCalendarAlt,
  FaUsers,
  FaAward,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaExternalLinkAlt,
  FaBars
} from 'react-icons/fa'
import { Link as RouterLink } from 'react-router-dom'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import RiskDisclosures from './pages/RiskDisclosures'
import AssetsPage from './pages/AssetsPage'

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
  const [selectedCategory, setSelectedCategory] = useState(null)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isMobileMenuOpen, onOpen: onMobileMenuOpen, onClose: onMobileMenuClose } = useDisclosure()

  const cardBg = useColorModeValue('white', '#1a1a1a')
  const borderColor = useColorModeValue('gray.200', '#2a2a2a')
  const textPrimary = useColorModeValue('gray.800', 'white')
  const textSecondary = useColorModeValue('gray.600', 'gray.300')
  const textMuted = useColorModeValue('gray.500', 'gray.400')
  const headingColor = useColorModeValue('gray.800', 'white')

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
                to="/assets"
              >
                View All Assets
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
                to="/assets"
                onClick={onMobileMenuClose}
                w="full"
              >
                View All Assets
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
      <Container maxW="7xl" py={20}>
        <VStack spacing={8} textAlign="center">
          <VStack spacing={6}>
            <Heading
              as="h1"
              size="4xl"
              bgGradient="linear(to-r, #1DB954, #1ed760)"
              bgClip="text"
              fontWeight="bold"
            >
              Affect.fund Diversified Growth Fund
            </Heading>
            <Text fontSize="xl" color={textSecondary} maxW="4xl">
              Expert-Curated Investment Fund for High-Net-Worth Individuals and Institutional Investors
            </Text>
            <Text fontSize="lg" color={textMuted} maxW="3xl">
              A hand-selected portfolio of 229+ assets spanning technology, healthcare,
              financial services, and digital assets. Each holding is personally researched
              and selected by our investment team for sophisticated investors seeking
              diversified exposure to the world's most innovative companies.
            </Text>
          </VStack>

          {/* Key Metrics */}
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={8} w="full" maxW="4xl">
            <Stat textAlign="center">
              <StatLabel color={textMuted}>Target AUM</StatLabel>
              <StatNumber color="#1DB954" fontSize="2xl">$100K</StatNumber>
              <StatHelpText color={textMuted}>Year 1 Target</StatHelpText>
            </Stat>
            <Stat textAlign="center">
              <StatLabel color={textMuted}>Fund Launch</StatLabel>
              <StatNumber color="#1DB954" fontSize="2xl">Oct 7, 2025</StatNumber>
              <StatHelpText color={textMuted}>Inception Date</StatHelpText>
            </Stat>
            <Stat textAlign="center">
              <StatLabel color={textMuted}>Target Return</StatLabel>
              <StatNumber color="#1DB954" fontSize="2xl">20-25%</StatNumber>
              <StatHelpText color={textMuted}>Annual Target</StatHelpText>
            </Stat>
            <Stat textAlign="center">
              <StatLabel color={textMuted}>Portfolio Holdings</StatLabel>
              <StatNumber color="#1DB954" fontSize="2xl">229</StatNumber>
              <StatHelpText color={textMuted}>Diversified Assets</StatHelpText>
            </Stat>
          </SimpleGrid>

          {/* Fund Details Summary */}
          <Card bg="#1a1a1a" borderRadius="xl" border="2px solid" borderColor="#1DB954" w="full" maxW="4xl">
            <CardHeader>
              <Flex align="center" gap={3}>
                <Icon as={FaGem} color="#1DB954" boxSize={6} />
                <Heading size="md" color="white">Fund Details</Heading>
                <Badge colorScheme="green" variant="solid" ml="auto">
                  Investment Information
                </Badge>
              </Flex>
            </CardHeader>
            <CardBody>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 5 }} spacing={6}>
                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaCalendarAlt} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Inception Date</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="lg" textAlign="center">{fundDetails.inceptionDate}</Text>
                </VStack>

                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaDollarSign} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Minimum Investment</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="lg" textAlign="center">{fundDetails.minimumInvestment}</Text>
                </VStack>

                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaCogs} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Management Fee</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="lg" textAlign="center">{fundDetails.managementFee}</Text>
                </VStack>

                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaArrowUp} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Performance Fee</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="lg" textAlign="center">{fundDetails.performanceFee}</Text>
                </VStack>

                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaChartPie} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Expense Ratio</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="lg" textAlign="center">{fundDetails.expenseRatio}</Text>
                </VStack>
              </SimpleGrid>
            </CardBody>
          </Card>


        </VStack>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Fund Overview */}
      <Container maxW="7xl" py={20}>
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center">
            <Heading size="2xl" color="white">
              Fund Overview & Strategy
            </Heading>
            <Text fontSize="lg" color={textMuted} maxW="3xl">
              Our investment strategy combines hands-on fundamental analysis with thematic investing
              to capture growth across multiple sectors and asset classes. Every decision is made
              through careful manual research and expert judgment.
            </Text>
          </VStack>

          <Grid templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }} gap={8}>
            <GridItem>
              <Card bg={cardBg} borderRadius="xl" borderColor={borderColor}>
                <CardHeader>
                  <Heading size="md" color={textPrimary}>Investment Philosophy</Heading>
                </CardHeader>
                <CardBody>
                  <VStack align="start" spacing={4}>
                    <List spacing={3}>
                      <ListItem>
                        <ListIcon as={FaCheckCircle} color="#1DB954" />
                        <Text color={textSecondary}>Long-term growth orientation with quality focus</Text>
                      </ListItem>
                      <ListItem>
                        <ListIcon as={FaCheckCircle} color="#1DB954" />
                        <Text color={textSecondary}>Diversification across sectors and geographies</Text>
                      </ListItem>
                      <ListItem>
                        <ListIcon as={FaCheckCircle} color="#1DB954" />
                        <Text color={textSecondary}>Risk-adjusted returns through careful selection</Text>
                      </ListItem>
                      <ListItem>
                        <ListIcon as={FaCheckCircle} color="#1DB954" />
                        <Text color={textSecondary}>ESG considerations in investment decisions</Text>
                      </ListItem>
                    </List>
                  </VStack>
                </CardBody>
              </Card>
            </GridItem>

            <GridItem>
              <Card bg={cardBg} borderRadius="xl" border="2px solid" borderColor="#1DB954">
                <CardHeader>
                  <Flex align="center" gap={3}>
                    <Icon as={FaChartLine} color="#1DB954" boxSize={6} />
                    <Heading size="md" color={textPrimary}>Fund Details</Heading>
                    <Badge colorScheme="green" variant="solid" ml="auto">
                      Key Information
                    </Badge>
                  </Flex>
                </CardHeader>
                <CardBody>
                  <VStack align="start" spacing={5}>
                    <HStack justify="space-between" w="full" p={3} bg="#1a1a1a" borderRadius="md">
                      <VStack align="start" spacing={1}>
                        <Text color={textMuted} fontSize="sm">Inception Date</Text>
                        <Text color="#1DB954" fontWeight="bold" fontSize="lg">{fundDetails.inceptionDate}</Text>
                      </VStack>
                      <Icon as={FaCalendarAlt} color="#1DB954" boxSize={5} />
                    </HStack>

                    <HStack justify="space-between" w="full" p={3} bg="#1a1a1a" borderRadius="md">
                      <VStack align="start" spacing={1}>
                        <Text color={textMuted} fontSize="sm">Minimum Investment</Text>
                        <Text color="#1DB954" fontWeight="bold" fontSize="lg">{fundDetails.minimumInvestment}</Text>
                      </VStack>
                      <Icon as={FaDollarSign} color="#1DB954" boxSize={5} />
                    </HStack>

                    <HStack justify="space-between" w="full" p={3} bg="#1a1a1a" borderRadius="md">
                      <VStack align="start" spacing={1}>
                        <Text color={textMuted} fontSize="sm">Management Fee</Text>
                        <Text color="#1DB954" fontWeight="bold" fontSize="lg">{fundDetails.managementFee}</Text>
                        <Text color={textMuted} fontSize="xs">Annual fee</Text>
                      </VStack>
                      <Icon as={FaCogs} color="#1DB954" boxSize={5} />
                    </HStack>

                    <HStack justify="space-between" w="full" p={3} bg="#1a1a1a" borderRadius="md">
                      <VStack align="start" spacing={1}>
                        <Text color={textMuted} fontSize="sm">Performance Fee</Text>
                        <Text color="#1DB954" fontWeight="bold" fontSize="lg">{fundDetails.performanceFee}</Text>
                        <Text color={textMuted} fontSize="xs">On profits only</Text>
                      </VStack>
                      <Icon as={FaArrowUp} color="#1DB954" boxSize={5} />
                    </HStack>

                    <HStack justify="space-between" w="full" p={3} bg="#1a1a1a" borderRadius="md">
                      <VStack align="start" spacing={1}>
                        <Text color={textMuted} fontSize="sm">Total Expense Ratio</Text>
                        <Text color="#1DB954" fontWeight="bold" fontSize="lg">{fundDetails.expenseRatio}</Text>
                        <Text color={textMuted} fontSize="xs">All-in cost</Text>
                      </VStack>
                      <Icon as={FaChartPie} color="#1DB954" boxSize={5} />
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>
            </GridItem>
          </Grid>
        </VStack>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Portfolio Composition */}
      <Container maxW="7xl" py={20}>
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center">
            <Heading size="2xl" color="white">
              Portfolio Composition
            </Heading>
            <Text fontSize="lg" color={textMuted} maxW="3xl">
              Strategic allocation across 8 major asset categories with 229 carefully selected holdings
            </Text>
          </VStack>

          {/* Portfolio Allocation Chart */}
          <Card bg={cardBg} borderRadius="xl" borderColor={borderColor} w="full">
            <CardHeader>
              <Heading size="md" color={textPrimary}>Asset Allocation</Heading>
            </CardHeader>
            <CardBody>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
                {fundCategories.map((category, index) => {
                  // Map category IDs to valid Chakra UI colorSchemes
                  const colorSchemeMap = {
                    'tech-ai': 'green',
                    'semiconductors': 'blue',
                    'healthcare': 'purple',
                    'financials': 'orange',
                    'crypto': 'yellow',
                    'consumer': 'teal',
                    'energy': 'cyan',
                    'international': 'pink'
                  }

                  return (
                    <Box key={index}>
                      <VStack spacing={3}>
                        <Icon as={category.icon} boxSize={8} color={category.color} />
                        <Text fontWeight="bold" color="white" textAlign="center">
                          {category.name}
                        </Text>
                        <Text fontSize="2xl" fontWeight="bold" color={category.color}>
                          {category.percentage}%
                        </Text>
                        <Progress
                          value={category.percentage}
                          colorScheme={colorSchemeMap[category.id] || 'green'}
                          size="lg"
                          w="full"
                          borderRadius="md"
                        />
                        <Text fontSize="sm" color={textMuted} textAlign="center">
                          {category.description}
                        </Text>
                      </VStack>
                    </Box>
                  )
                })}
              </SimpleGrid>
            </CardBody>
          </Card>

          {/* Detailed Holdings */}
          <Tabs variant="soft-rounded" colorScheme="green" w="full">
            <TabList flexWrap="wrap" justify="center">
              {fundCategories.map((category, index) => (
                <Tab key={index} onClick={() => setSelectedCategory(category)}>
                  <HStack spacing={2}>
                    <Icon as={category.icon} />
                    <Text>{category.name}</Text>
                  </HStack>
                </Tab>
              ))}
            </TabList>

            <TabPanels>
              {fundCategories.map((category, index) => (
                <TabPanel key={index} px={0}>
                  <Card bg={cardBg} borderRadius="xl" borderColor={borderColor}>
                    <CardHeader>
                      <Flex align="center" gap={3}>
                        <Icon as={category.icon} boxSize={6} color={category.color} />
                        <VStack align="start" spacing={1}>
                          <Heading size="md" color={textPrimary}>
                            {category.name}
                          </Heading>
                          <Text fontSize="sm" color={textMuted}>
                            {category.description} • {category.percentage}% allocation
                          </Text>
                        </VStack>
                      </Flex>
                    </CardHeader>
                    <CardBody overflowX="auto">
                      <Table variant="simple" colorScheme="gray">
                        <Thead>
                          <Tr>
                            <Th color={textMuted}>Symbol</Th>
                            <Th color={textMuted} display={{ base: "none", sm: "table-cell" }}>Company</Th>
                            <Th color={textMuted}>Weight</Th>
                            <Th color={textMuted} display={{ base: "none", md: "table-cell" }}>Investment Thesis</Th>
                          </Tr>
                        </Thead>
                        <Tbody>
                          {category.keyHoldings.map((holding, holdingIndex) => (
                            <Tr key={holdingIndex}>
                              <Td color={textPrimary} fontWeight="bold">{holding.symbol}</Td>
                              <Td color={textSecondary} display={{ base: "none", sm: "table-cell" }}>{holding.name}</Td>
                              <Td color={category.color} fontWeight="medium">{holding.weight}</Td>
                              <Td color={textMuted} fontSize="sm" display={{ base: "none", md: "table-cell" }}>{holding.note}</Td>
                            </Tr>
                          ))}
                        </Tbody>
                      </Table>
                    </CardBody>
                  </Card>
                </TabPanel>
              ))}
            </TabPanels>
          </Tabs>
        </VStack>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Performance Section */}
      <Container maxW="7xl" py={20}>
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center">
            <Heading size="2xl" color="white">
              Investment Targets & Strategy
            </Heading>
            <Text fontSize="lg" color={textMuted} maxW="3xl">
              Our clear, measurable goals designed to help you understand exactly what to expect from your investment
            </Text>
          </VStack>

          {/* Simplified Overview */}
          <Card bg={cardBg} borderRadius="xl" border="2px solid" borderColor="#1DB954" w="full">
            <CardHeader>
              <Flex align="center" gap={3}>
                <Icon as={FaChartLine} color="#1DB954" boxSize={6} />
                <Heading size="md" color={textPrimary}>What This Means For You</Heading>
                <Badge colorScheme="green" variant="solid" ml="auto">
                  Simple Overview
                </Badge>
              </Flex>
            </CardHeader>
            <CardBody>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaRocket} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Expected Annual Return</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="2xl" textAlign="center">20-25%</Text>
                  <Text color={textMuted} fontSize="xs" textAlign="center">vs. 10-12% for S&P 500</Text>
                </VStack>

                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaShieldAlt} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Worst Case Scenario</Text>
                  <Text color="red.400" fontWeight="bold" fontSize="2xl" textAlign="center">-15%</Text>
                  <Text color={textMuted} fontSize="xs" textAlign="center">Maximum expected loss</Text>
                </VStack>

                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaChartPie} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Risk Level</Text>
                  <Text color="yellow.400" fontWeight="bold" fontSize="2xl" textAlign="center">Moderate</Text>
                  <Text color={textMuted} fontSize="xs" textAlign="center">Balanced growth approach</Text>
                </VStack>

                <VStack spacing={2} p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                  <Icon as={FaAward} color="#1DB954" boxSize={6} />
                  <Text color={textMuted} fontSize="sm" textAlign="center">Performance Goal</Text>
                  <Text color="#1DB954" fontWeight="bold" fontSize="2xl" textAlign="center">Beat Market</Text>
                  <Text color={textMuted} fontSize="xs" textAlign="center">Outperform by 10-15%</Text>
                </VStack>
              </SimpleGrid>
            </CardBody>
          </Card>

          <Grid templateColumns={{ base: "1fr", lg: "repeat(3, 1fr)" }} gap={8}>
            <GridItem>
              <Card bg={cardBg} borderRadius="xl" borderColor={borderColor}>
                <CardHeader>
                  <Heading size="md" color={textPrimary}>Our Investment Strategy</Heading>
                  <Text fontSize="sm" color={textMuted}>How we plan to achieve these returns</Text>
                </CardHeader>
                <CardBody>
                  <VStack spacing={6}>
                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">Risk-Adjusted Returns</Text>
                        <Text color="#1DB954" fontWeight="bold">1.5+</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        This measures how much extra return you get for the risk you take.
                        A score above 1.0 is considered good - we target 1.5+ for excellent risk-adjusted performance.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">Maximum Loss Limit</Text>
                        <Text color="red.400" fontWeight="bold">-15%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        The most we expect to lose in any given period. This is our "stop-loss"
                        to protect your capital during market downturns.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">Price Swings</Text>
                        <Text color={textPrimary} fontWeight="bold">15-20%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        How much the fund's value might go up and down each year.
                        This is normal for growth-focused investments.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">Market Sensitivity</Text>
                        <Text color={textPrimary} fontWeight="bold">0.8-1.2</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        How much our fund moves compared to the overall market.
                        1.0 = moves with market, 0.8 = less volatile, 1.2 = more volatile.
                      </Text>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>
            </GridItem>

            <GridItem>
              <Card bg={cardBg} borderRadius="xl" borderColor={borderColor}>
                <CardHeader>
                  <Heading size="md" color={textPrimary}>Expected Returns</Heading>
                  <Text fontSize="sm" color={textMuted}>Realistic targets based on our strategy</Text>
                </CardHeader>
                <CardBody>
                  <VStack spacing={6}>
                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">First Year</Text>
                        <Text color="#1DB954" fontWeight="bold">20-25%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        Our target for the first year as we establish positions and
                        the market responds to our strategy.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">3 Years</Text>
                        <Text color="#1DB954" fontWeight="bold">22-28%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        Medium-term target as our investments mature and
                        compound returns begin to accelerate.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">5 Years</Text>
                        <Text color="#1DB954" fontWeight="bold">25-30%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        Long-term target showing the power of compound growth
                        and our diversified approach.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">Ongoing Goal</Text>
                        <Text color="#1DB954" fontWeight="bold">20%+ CAGR</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        Compound Annual Growth Rate - our long-term average target
                        for consistent wealth building.
                      </Text>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>
            </GridItem>

            <GridItem>
              <Card bg={cardBg} borderRadius="xl" borderColor={borderColor}>
                <CardHeader>
                  <Heading size="md" color={textPrimary}>Market Comparison</Heading>
                  <Text fontSize="sm" color={textMuted}>How we stack up against major indexes</Text>
                </CardHeader>
                <CardBody>
                  <VStack spacing={6}>
                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">S&P 500 (Large US Companies)</Text>
                        <Text color={textPrimary} fontWeight="bold">+10-12%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        The benchmark for large US stocks. We aim to significantly
                        outperform this with our active strategy.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">Russell 2000 (Small Companies)</Text>
                        <Text color={textPrimary} fontWeight="bold">+8-10%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        Small-cap stocks typically return less but are more volatile.
                        Our diversified approach aims to beat this too.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#2a2a2a">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">MSCI World (Global Market)</Text>
                        <Text color={textPrimary} fontWeight="bold">+9-11%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        Global stock market average. Our international holdings
                        help us outperform this benchmark.
                      </Text>
                    </Box>

                    <Box p={4} bg="#121212" borderRadius="md" border="1px solid" borderColor="#1DB954">
                      <HStack justify="space-between" w="full" mb={2}>
                        <Text color={textMuted} fontSize="sm">Our Target Outperformance</Text>
                        <Text color="#1DB954" fontWeight="bold">+10-15%</Text>
                      </HStack>
                      <Text color={textSecondary} fontSize="xs">
                        This is our "alpha" - the extra return we aim to generate
                        above and beyond what the market provides.
                      </Text>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>
            </GridItem>
          </Grid>

          {/* Key Takeaway */}
          <Card bg="#1a1a1a" borderRadius="xl" border="2px solid" borderColor="#1DB954" w="full">
            <CardBody p={8}>
              <VStack spacing={4} textAlign="center">
                <Icon as={FaInfoCircle} color="#1DB954" boxSize={8} />
                <Heading size="md" color="white">The Bottom Line</Heading>
                <Text color={textSecondary} fontSize="lg" maxW="4xl">
                  We're targeting <strong>20-25% annual returns</strong> while keeping maximum losses under <strong>15%</strong>.
                  This means if you invest $10,000, you could potentially see it grow to $12,000-$12,500 in the first year,
                  with the worst-case scenario being a drop to $8,500. Our goal is to consistently beat the market by 10-15%
                  through careful stock selection and diversification.
                </Text>
                <Text color={textMuted} fontSize="sm">
                  *Past performance does not guarantee future results. All investments carry risk of loss.
                </Text>
              </VStack>
            </CardBody>
          </Card>
        </VStack>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Risk Factors */}
      <Container maxW="7xl" py={20}>
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center">
            <Heading size="2xl" color="white">
              Risk Factors & Considerations
            </Heading>
            <Text fontSize="lg" color={textMuted} maxW="3xl">
              Important risk factors that investors should consider before investing
            </Text>
          </VStack>

          <Accordion allowToggle w="full">
            {riskFactors.map((risk, index) => (
              <AccordionItem key={index} borderColor={borderColor}>
                <h2>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      <HStack spacing={3}>
                        <Badge
                          colorScheme={risk.severity === 'High' ? 'red' : risk.severity === 'Medium' ? 'yellow' : 'green'}
                          variant="solid"
                        >
                          {risk.severity}
                        </Badge>
                        <Text fontWeight="bold" color="white">
                          {risk.category}
                        </Text>
                      </HStack>
                    </Box>
                    <AccordionIcon color="gray.400" />
                  </AccordionButton>
                </h2>
                <AccordionPanel pb={4}>
                  <Text color={textSecondary}>
                    {risk.description}
                  </Text>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>

          <Card bg={cardBg} borderRadius="xl" borderColor={borderColor}>
            <CardBody>
              <HStack spacing={4}>
                <Icon as={FaExclamationTriangle} color="yellow.400" boxSize={6} />
                <VStack align="start" spacing={2}>
                  <Text fontWeight="bold" color={textPrimary}>
                    Important Disclaimer
                  </Text>
                <Text color={textSecondary} fontSize="sm">
                  Past performance does not guarantee future results. All investments carry risk of loss.
                  The fund is suitable only for sophisticated investors who can bear the risk of substantial losses.
                  All investment decisions are made through manual research and expert analysis.
                </Text>
                </VStack>
              </HStack>
            </CardBody>
          </Card>
        </VStack>
      </Container>

      {/* CTA Section */}
      <Container maxW="7xl" py={20}>
        <Card bg={cardBg} borderRadius="2xl" borderColor={borderColor}>
          <CardBody p={12}>
            <VStack spacing={8} textAlign="center">
              <VStack spacing={4}>
                <Heading size="xl">
                  Ready to Invest with Affect.fund?
                </Heading>
                <Text fontSize="lg" color={textMuted} maxW="2xl">
                  Join sophisticated investors who trust our hand-picked, expert-curated approach
                  to building wealth through strategic diversification and thematic investing.
                  Every investment is personally researched and selected by our team.
                </Text>
              </VStack>

              <HStack spacing={4} flexWrap="wrap" justify="center">
                <Button
                  size="lg"
                  variant="spotify"
                  leftIcon={<FaUsers />}
                  px={8}
                  py={6}
                  fontSize="lg"
                  borderRadius="xl"
                  borderColor="#1DB954"
                  color="#white"
                  _hover={{ bg: "#1DB954", color: "white" }}
                  as="a"
                  href="https://tidycal.com/benvspak/investment-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Schedule Consultation
                </Button>
              </HStack>

              <Text fontSize="sm" color={textMuted} textAlign="center" maxW="2xl">
                Minimum investment: $10,000 • Accredited investors only •
                Investment advisory services provided by Affect.fund
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </Container>

      {/* Footer */}
      <Box bg="#121212" py={8} borderTop="1px solid" borderColor="#2a2a2a">
        <Container maxW="7xl">
          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={8}>
            <GridItem>
              <VStack align="start" spacing={4}>
                <Heading size="md" color="#1DB954">
                  Affect.fund
                </Heading>
                <Text color={textMuted} fontSize="sm">
                  Professional investment management with hand-selected portfolios for sophisticated investors.
                </Text>
              </VStack>
            </GridItem>
            <GridItem>
              <VStack align="start" spacing={3}>
                <Text fontWeight="bold" color="white">Legal</Text>
                <Link as={RouterLink} to="/privacy-policy" color={textMuted} fontSize="sm" _hover={{ color: "#1DB954" }}>
                  Privacy Policy
                </Link>
                <Link as={RouterLink} to="/terms-of-service" color={textMuted} fontSize="sm" _hover={{ color: "#1DB954" }}>
                  Terms of Service
                </Link>
                <Link as={RouterLink} to="/risk-disclosures" color={textMuted} fontSize="sm" _hover={{ color: "#1DB954" }}>
                  Risk Disclosures
                </Link>
              </VStack>
            </GridItem>
          </Grid>
          <Divider my={8} borderColor="#2a2a2a" />
          <VStack spacing={4}>
            <Text color={textMuted} textAlign="center" fontSize="sm">
              © 2025 Affect.fund. All rights reserved.
            </Text>
            <Text fontSize="xs" color={textMuted} textAlign="center" maxW="2xl">
              Investment advisory services provided by Affect.fund. This material is for informational purposes only
              and does not constitute investment advice. Past performance does not guarantee future results.
            </Text>
          </VStack>
        </Container>
      </Box>

      {/* Modal for Full Prospectus */}
      <Modal isOpen={isOpen} onClose={onClose} size="6xl">
        <ModalOverlay />
        <ModalContent bg="#1a1a1a" borderColor="#2a2a2a">
          <ModalHeader color={textPrimary}>Full Investment Prospectus</ModalHeader>
          <ModalCloseButton color={textMuted} />
          <ModalBody pb={6}>
            <VStack spacing={6} align="stretch">
              <Text color={textSecondary}>
                This is a comprehensive investment prospectus containing detailed information about
                the Affect.fund Diversified Growth Fund, including complete holdings, risk factors,
                fee structure, and regulatory disclosures.
              </Text>
              <Button variant="spotify" leftIcon={<FaDownload />}>
                Download Full PDF
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/risk-disclosures" element={<RiskDisclosures />} />
      </Routes>
    </Router>
  )
}

export default App
