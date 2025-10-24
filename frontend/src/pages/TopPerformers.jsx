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
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Spinner,
  Center,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  useColorModeValue,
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
  FaTrophy,
  FaCrown,
  FaRobot,
  FaCogs,
  FaBitcoin,
  FaHeartbeat,
  FaBolt,
  FaShieldAlt,
  FaShoppingCart,
  FaIndustry,
  FaWater,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaBars
} from 'react-icons/fa'
import { Link as RouterLink } from 'react-router-dom'

function TopPerformers() {
  const { isOpen: isMobileMenuOpen, onOpen: onMobileMenuOpen, onClose: onMobileMenuClose } = useDisclosure()
  const [topPerformers, setTopPerformers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('percentChange')
  const [sortOrder, setSortOrder] = useState('desc')
  const [filterSource, setFilterSource] = useState('all')

  const cardBg = useColorModeValue('white', '#1a1a1a')
  const borderColor = useColorModeValue('gray.200', '#2a2a2a')
  const textPrimary = useColorModeValue('gray.800', 'white')
  const textSecondary = useColorModeValue('gray.600', 'gray.300')

  useEffect(() => {
    const loadTopPerformers = async () => {
      try {
        setLoading(true)
        const data = await apiService.getTopPerformers()
        setTopPerformers(data)
        setError(null)
      } catch (err) {
        console.error('Error loading top performers:', err)
        setError('Failed to load top performers data')
      } finally {
        setLoading(false)
      }
    }

    loadTopPerformers()
  }, [])

  // Filter and sort data
  const filteredAndSortedData = topPerformers
    .filter(item => {
      const matchesSearch = item.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.company.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesSource = filterSource === 'all' || item.source === filterSource
      return matchesSearch && matchesSource
    })
    .sort((a, b) => {
      let aValue = a[sortBy]
      let bValue = b[sortBy]

      if (sortBy === 'percentChange' || sortBy === 'priceChange') {
        aValue = parseFloat(aValue) || 0
        bValue = parseFloat(bValue) || 0
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

  const getSourceIcon = (source) => {
    switch (source) {
      case 'portfolio':
        return FaCrown
      case 'asset':
        return FaChartLine
      case 'both':
        return FaTrophy
      default:
        return FaChartLine
    }
  }

  const getSourceColor = (source) => {
    switch (source) {
      case 'portfolio':
        return '#FFD700'
      case 'asset':
        return '#1DB954'
      case 'both':
        return '#FF6B6B'
      default:
        return '#1DB954'
    }
  }

  const getSourceLabel = (source) => {
    switch (source) {
      case 'portfolio':
        return 'Portfolio'
      case 'asset':
        return 'Asset'
      case 'both':
        return 'Both'
      default:
        return 'Unknown'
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

  const formatPercent = (value) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <Box minH="100vh" bg="#191414">
        <Center h="100vh">
          <VStack spacing={4}>
            <Spinner size="xl" color="#1DB954" thickness="4px" />
            <Text color="gray.300" fontSize="lg">Loading top performers...</Text>
          </VStack>
        </Center>
      </Box>
    )
  }

  if (error) {
    return (
      <Box minH="100vh" bg="#191414">
        <Container maxW="7xl" py={12}>
          <Alert status="error" borderRadius="lg">
            <AlertIcon />
            <AlertTitle>Error!</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </Container>
      </Box>
    )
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
                bg="#FF6B6B"
                color="white"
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
                bg="#FF6B6B"
                color="white"
              >
                Top Performers
              </Button>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Page Header */}
      <Box bg="#1a1a1a" borderBottom="1px solid" borderColor="#2a2a2a" py={6}>
        <Container maxW="7xl">
          <HStack spacing={4}>
            <Icon as={FaTrophy} boxSize={8} color="#FFD700" />
            <VStack align="start" spacing={0}>
              <Heading size="lg" color="#FFD700">
                Top Performers
              </Heading>
              <Text fontSize="sm" color="gray.400">
                Best performing assets across all tracked markets
              </Text>
            </VStack>
          </HStack>
        </Container>
      </Box>

      <Container maxW="7xl" py={8}>
        {/* Summary Stats */}
        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={6} mb={8}>
          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Total Assets</StatLabel>
                <StatNumber color="#1DB954" fontSize="2xl">{topPerformers.length}</StatNumber>
                <StatHelpText color="gray.400">
                  Tracked performers
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Top Gainer</StatLabel>
                <StatNumber color="#FFD700" fontSize="2xl">
                  {topPerformers.length > 0 ? formatPercent(topPerformers[0]?.percentChange || 0) : 'N/A'}
                </StatNumber>
                <StatHelpText color="gray.400">
                  {topPerformers.length > 0 ? topPerformers[0]?.symbol : 'No data'}
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Portfolio Assets</StatLabel>
                <StatNumber color="#FFD700" fontSize="2xl">
                  {topPerformers.filter(p => p.source === 'portfolio' || p.source === 'both').length}
                </StatNumber>
                <StatHelpText color="gray.400">
                  Direct holdings
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Asset Trackers</StatLabel>
                <StatNumber color="#1DB954" fontSize="2xl">
                  {topPerformers.filter(p => p.source === 'asset' || p.source === 'both').length}
                </StatNumber>
                <StatHelpText color="gray.400">
                  Monitored assets
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        {/* Filters */}
        <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a" mb={6}>
          <CardBody>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
              <InputGroup>
                <InputLeftElement>
                  <Icon as={FaSearch} color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search by symbol or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  bg="#121212"
                  borderColor="#2a2a2a"
                  color="white"
                  _placeholder={{ color: 'gray.500' }}
                />
              </InputGroup>

              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                bg="#121212"
                borderColor="#2a2a2a"
                color="white"
              >
                <option value="percentChange" style={{ backgroundColor: '#121212', color: 'white' }}>Sort by % Change</option>
                <option value="priceChange" style={{ backgroundColor: '#121212', color: 'white' }}>Sort by Price Change</option>
                <option value="symbol" style={{ backgroundColor: '#121212', color: 'white' }}>Sort by Symbol</option>
                <option value="company" style={{ backgroundColor: '#121212', color: 'white' }}>Sort by Company</option>
              </Select>

              <HStack spacing={2}>
                <Select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  bg="#121212"
                  borderColor="#2a2a2a"
                  color="white"
                  w="120px"
                >
                  <option value="desc" style={{ backgroundColor: '#121212', color: 'white' }}>Desc</option>
                  <option value="asc" style={{ backgroundColor: '#121212', color: 'white' }}>Asc</option>
                </Select>

                <Select
                  value={filterSource}
                  onChange={(e) => setFilterSource(e.target.value)}
                  bg="#121212"
                  borderColor="#2a2a2a"
                  color="white"
                  flex="1"
                >
                  <option value="all" style={{ backgroundColor: '#121212', color: 'white' }}>All Sources</option>
                  <option value="portfolio" style={{ backgroundColor: '#121212', color: 'white' }}>Portfolio</option>
                  <option value="asset" style={{ backgroundColor: '#121212', color: 'white' }}>Asset</option>
                  <option value="both" style={{ backgroundColor: '#121212', color: 'white' }}>Both</option>
                </Select>
              </HStack>
            </SimpleGrid>
          </CardBody>
        </Card>

        {/* Top Performers Table */}
        <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
          <CardHeader>
            <HStack justify="space-between">
              <Heading size="md" color="white">
                Top Performers ({filteredAndSortedData.length})
              </Heading>
              <Tooltip label="Data combines top performers from both portfolio holdings and tracked assets">
                <Icon as={FaInfoCircle} color="gray.400" />
              </Tooltip>
            </HStack>
          </CardHeader>
          <CardBody>
            <Box overflowX="auto">
              <Table variant="simple" colorScheme="green">
                <Thead>
                  <Tr>
                    <Th color="gray.400">Rank</Th>
                    <Th color="gray.400">Symbol</Th>
                    <Th color="gray.400">Company</Th>
                    <Th color="gray.400">Source</Th>
                    <Th color="gray.400">Start Price</Th>
                    <Th color="gray.400">Current Price</Th>
                    <Th color="gray.400">Change</Th>
                    <Th color="gray.400">% Change</Th>
                    <Th color="gray.400">Start Date</Th>
                    <Th color="gray.400">Notes</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {filteredAndSortedData.map((performer, index) => (
                    <Tr key={`${performer.symbol}-${performer.source}`}>
                      <Td color="gray.300" fontWeight="bold">
                        #{index + 1}
                      </Td>
                      <Td>
                        <HStack>
                          <Text color="white" fontWeight="bold">{performer.symbol}</Text>
                          <Icon
                            as={getSourceIcon(performer.source)}
                            color={getSourceColor(performer.source)}
                            boxSize={3}
                          />
                        </HStack>
                      </Td>
                      <Td color="gray.300" maxW="200px">
                        <Text isTruncated>{performer.company}</Text>
                      </Td>
                      <Td>
                        <Badge
                          colorScheme={performer.source === 'portfolio' ? 'yellow' : performer.source === 'both' ? 'red' : 'green'}
                          variant="subtle"
                        >
                          {getSourceLabel(performer.source)}
                        </Badge>
                      </Td>
                      <Td color="gray.300">
                        {formatCurrency(performer.startPrice)}
                      </Td>
                      <Td color="white" fontWeight="bold">
                        {formatCurrency(performer.currentPrice)}
                      </Td>
                      <Td>
                        <HStack>
                          <Icon
                            as={performer.priceChange >= 0 ? FaArrowUp : FaArrowDown}
                            color={performer.priceChange >= 0 ? '#1DB954' : '#FF6B6B'}
                            boxSize={3}
                          />
                          <Text
                            color={performer.priceChange >= 0 ? '#1DB954' : '#FF6B6B'}
                            fontWeight="bold"
                          >
                            {formatCurrency(performer.priceChange)}
                          </Text>
                        </HStack>
                      </Td>
                      <Td>
                        <Text
                          color={performer.percentChange >= 0 ? '#1DB954' : '#FF6B6B'}
                          fontWeight="bold"
                        >
                          {formatPercent(performer.percentChange)}
                        </Text>
                      </Td>
                      <Td color="gray.300" fontSize="sm">
                        {formatDate(performer.startDate)}
                      </Td>
                      <Td color="gray.400" maxW="300px">
                        <Text isTruncated fontSize="sm">
                          {performer.notes}
                        </Text>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </Box>
          </CardBody>
        </Card>

        {/* Additional Info */}
        <Card bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a" mt={6}>
          <CardBody>
            <VStack spacing={4} align="start">
              <Heading size="sm" color="white">About Top Performers</Heading>
              <Text color="gray.300" fontSize="sm">
                This data combines the best performing assets from both our direct portfolio holdings and our broader asset tracking system.
                The data is updated daily and includes assets that have shown significant positive performance since their tracking began.
              </Text>
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} w="full">
                <HStack>
                  <Icon as={FaCrown} color="#FFD700" />
                  <Text color="gray.300" fontSize="sm">
                    <Text as="span" fontWeight="bold" color="#FFD700">Portfolio:</Text> Direct holdings in our fund
                  </Text>
                </HStack>
                <HStack>
                  <Icon as={FaChartLine} color="#1DB954" />
                  <Text color="gray.300" fontSize="sm">
                    <Text as="span" fontWeight="bold" color="#1DB954">Asset:</Text> Monitored assets for research
                  </Text>
                </HStack>
                <HStack>
                  <Icon as={FaTrophy} color="#FF6B6B" />
                  <Text color="gray.300" fontSize="sm">
                    <Text as="span" fontWeight="bold" color="#FF6B6B">Both:</Text> Appears in both categories
                  </Text>
                </HStack>
              </SimpleGrid>
            </VStack>
          </CardBody>
        </Card>
      </Container>
    </Box>
  )
}

export default TopPerformers
