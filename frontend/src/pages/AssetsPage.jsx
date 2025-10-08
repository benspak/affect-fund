import React, { useState, useEffect } from 'react'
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
  Tooltip
} from '@chakra-ui/react'
import {
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
  FaTrophy,
  FaSearch,
  FaFilter,
  FaDollarSign,
  FaPercentage,
  FaBuilding,
  FaClock
} from 'react-icons/fa'
import { Link as RouterLink } from 'react-router-dom'

function AssetsPage() {
  const [assets, setAssets] = useState([])
  const [filteredAssets, setFilteredAssets] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('percentChange-desc')
  const [summaryStats, setSummaryStats] = useState({})

  useEffect(() => {
    // Load assets from JSON file
    fetch('/Assets_with_prices.json')
      .then(response => response.json())
      .then(data => {
        setAssets(data)
        setFilteredAssets(data)
        calculateSummaryStats(data)
      })
      .catch(error => console.error('Error loading assets:', error))
  }, [])

  useEffect(() => {
    // Filter and sort assets
    let filtered = assets.filter(asset =>
      asset.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.notes.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Sort assets
    filtered = sortAssets(filtered, sortBy)
    setFilteredAssets(filtered)
  }, [searchTerm, sortBy, assets])

  const calculateSummaryStats = (data) => {
    const totalAssets = data.length
    const gainers = data.filter(a => a.priceDetails.percentChange > 0).length
    const losers = data.filter(a => a.priceDetails.percentChange < 0).length
    const avgChange = data.reduce((sum, a) => sum + a.priceDetails.percentChange, 0) / totalAssets

    // Find top gainer and loser
    const topGainer = data.reduce((max, a) =>
      a.priceDetails.percentChange > max.priceDetails.percentChange ? a : max
    )
    const topLoser = data.reduce((min, a) =>
      a.priceDetails.percentChange < min.priceDetails.percentChange ? a : min
    )

    // Calculate total market value (approximate based on current prices)
    const totalMarketValue = data.reduce((sum, a) => sum + a.priceDetails.currentPrice, 0)

    setSummaryStats({
      totalAssets,
      gainers,
      losers,
      avgChange,
      topGainer,
      topLoser,
      totalMarketValue
    })
  }

  const sortAssets = (assetsArray, sortMethod) => {
    const sorted = [...assetsArray]

    switch(sortMethod) {
      case 'percentChange-desc':
        return sorted.sort((a, b) => b.priceDetails.percentChange - a.priceDetails.percentChange)
      case 'percentChange-asc':
        return sorted.sort((a, b) => a.priceDetails.percentChange - b.priceDetails.percentChange)
      case 'price-desc':
        return sorted.sort((a, b) => b.priceDetails.currentPrice - a.priceDetails.currentPrice)
      case 'price-asc':
        return sorted.sort((a, b) => a.priceDetails.currentPrice - b.priceDetails.currentPrice)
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
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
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
              <Badge colorScheme="green" variant="solid" px={3} py={1} borderRadius="full">
                Live Asset Tracker
              </Badge>
            </HStack>
            <HStack spacing={4}>
              <Button
                variant="outline"
                size="sm"
                borderColor="#1DB954"
                color="#1DB954"
                _hover={{ bg: "#1DB954", color: "white" }}
                as={RouterLink}
                to="/"
              >
                Back to Fund
              </Button>
            </HStack>
          </Flex>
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
              Portfolio Assets Dashboard
            </Heading>
            <Text fontSize="xl" color="gray.300" maxW="3xl">
              Real-time tracking of all {assets.length} assets in the Affect.fund portfolio
            </Text>
          </VStack>
        </VStack>
      </Container>

      {/* Summary Statistics */}
      <Container maxW="7xl" pb={8}>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Total Assets</StatLabel>
                <StatNumber color="#1DB954" fontSize="3xl">{summaryStats.totalAssets}</StatNumber>
                <StatHelpText color="gray.400">
                  <HStack spacing={2}>
                    <Text color="green.400">{summaryStats.gainers} gainers</Text>
                    <Text>•</Text>
                    <Text color="red.400">{summaryStats.losers} losers</Text>
                  </HStack>
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Average Change</StatLabel>
                <StatNumber color={summaryStats.avgChange >= 0 ? 'green.400' : 'red.400'} fontSize="3xl">
                  {summaryStats.avgChange >= 0 ? '+' : ''}{summaryStats.avgChange?.toFixed(2)}%
                </StatNumber>
                <StatHelpText color="gray.400">
                  {summaryStats.avgChange >= 0 ? (
                    <HStack spacing={1}>
                      <StatArrow type="increase" />
                      <Text>Portfolio trending up</Text>
                    </HStack>
                  ) : (
                    <HStack spacing={1}>
                      <StatArrow type="decrease" />
                      <Text>Portfolio trending down</Text>
                    </HStack>
                  )}
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="green.500">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Top Gainer</StatLabel>
                <StatNumber color="green.400" fontSize="2xl">
                  {summaryStats.topGainer?.symbol}
                </StatNumber>
                <StatHelpText color="gray.400">
                  <HStack spacing={1}>
                    <Icon as={FaArrowUp} color="green.400" />
                    <Text color="green.400">+{summaryStats.topGainer?.priceDetails?.percentChange.toFixed(2)}%</Text>
                  </HStack>
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="red.500">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Top Loser</StatLabel>
                <StatNumber color="red.400" fontSize="2xl">
                  {summaryStats.topLoser?.symbol}
                </StatNumber>
                <StatHelpText color="gray.400">
                  <HStack spacing={1}>
                    <Icon as={FaArrowDown} color="red.400" />
                    <Text color="red.400">{summaryStats.topLoser?.priceDetails?.percentChange.toFixed(2)}%</Text>
                  </HStack>
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>
      </Container>

      <Divider borderColor="#2a2a2a" />

      {/* Filters and Search */}
      <Container maxW="7xl" py={8}>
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
            <option value="percentChange-desc">Highest % Change</option>
            <option value="percentChange-asc">Lowest % Change</option>
            <option value="price-desc">Highest Price</option>
            <option value="price-asc">Lowest Price</option>
            <option value="symbol-asc">Symbol (A-Z)</option>
            <option value="company-asc">Company (A-Z)</option>
          </Select>

          <Text color="gray.400" fontSize="sm" ml="auto">
            Showing {filteredAssets.length} of {assets.length} assets
          </Text>
        </HStack>
      </Container>

      {/* Assets Grid */}
      <Container maxW="7xl" pb={20}>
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
              borderColor="#2a2a2a"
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
                  <Badge
                    colorScheme={asset.priceDetails.percentChange >= 0 ? 'green' : 'red'}
                    variant="solid"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="sm"
                  >
                    {asset.priceDetails.percentChange >= 0 ? '+' : ''}
                    {asset.priceDetails.percentChange.toFixed(2)}%
                  </Badge>
                </Flex>
              </CardHeader>
              <CardBody pt={2}>
                <VStack spacing={4} align="stretch">
                  {/* Current Price */}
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
                    <Flex justify="space-between" fontSize="sm">
                      <HStack spacing={1}>
                        <Icon as={asset.priceDetails.change >= 0 ? FaArrowUp : FaArrowDown}
                              color={asset.priceDetails.change >= 0 ? 'green.400' : 'red.400'}
                              boxSize={3} />
                        <Text color={asset.priceDetails.change >= 0 ? 'green.400' : 'red.400'}>
                          {asset.priceDetails.change >= 0 ? '+' : ''}
                          {formatCurrency(asset.priceDetails.change)}
                        </Text>
                      </HStack>
                    </Flex>
                  </Box>

                  <Divider borderColor="#2a2a2a" />

                  {/* Price Range */}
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
                  <HStack spacing={2} pt={2}>
                    <Icon as={FaClock} color="gray.500" boxSize={3} />
                    <Text fontSize="xs" color="gray.500">
                      Updated: {formatDate(asset.priceDetails.lastUpdated)}
                    </Text>
                  </HStack>
                </VStack>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box bg="#121212" py={8} borderTop="1px solid" borderColor="#2a2a2a">
        <Container maxW="7xl">
          <VStack spacing={4}>
            <Text color="gray.400" textAlign="center" fontSize="sm">
              © 2025 Affect.fund. All rights reserved.
            </Text>
            <Text fontSize="xs" color="gray.500" textAlign="center" maxW="2xl">
              Price data is delayed and for informational purposes only. Not investment advice.
              Past performance does not guarantee future results.
            </Text>
          </VStack>
        </Container>
      </Box>
    </Box>
  )
}

export default AssetsPage
