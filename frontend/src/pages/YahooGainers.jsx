import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import apiService from '../services/api';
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
  Link,
  Spinner,
  Center,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  SimpleGrid,
  Icon,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Divider
} from '@chakra-ui/react';
import { FaArrowLeft, FaDownload, FaCopy, FaExternalLinkAlt, FaCalendar, FaChartLine, FaTrophy, FaFire, FaSync } from 'react-icons/fa';

const YahooGainers = () => {
  const [allGainersData, setAllGainersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAllGainersData = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      // Get the list of available files from the API
      const { files: availableFiles } = await apiService.getYahooGainersList();

      if (!availableFiles || availableFiles.length === 0) {
        throw new Error('No gainers files available');
      }

      // Fetch all available files in parallel for better performance
      const fetchPromises = availableFiles.map(async (filename) => {
        try {
          const data = await apiService.getYahooGainers(filename);
          // Extract date from filename
          const dateMatch = filename.match(/yahoo-gainers-(\d{4}-\d{2}-\d{2})/);
          const date = dateMatch ? dateMatch[1] : null;
          return { ...data, date, filename };
        } catch (err) {
          console.warn(`Error fetching ${filename}:`, err);
          return null;
        }
      });

      const results = await Promise.all(fetchPromises);
      const validData = results.filter(data => data !== null);

      // Sort by date (newest first)
      validData.sort((a, b) => {
        // Ensure dates are interpreted in local timezone for consistent sorting
        const dateA = new Date(a.date + 'T12:00:00');
        const dateB = new Date(b.date + 'T12:00:00');
        return dateB - dateA;
      });

      if (validData.length === 0) {
        throw new Error('No gainers data available');
      }

      setAllGainersData(validData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAllGainersData();
  }, []);

  const formatDate = (dateString) => {
    // Ensure date is interpreted in local timezone by adding time component
    const date = new Date(dateString + 'T12:00:00');
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const downloadJSON = (gainersData) => {
    if (!gainersData) return;
    const dataStr = JSON.stringify(gainersData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = gainersData.filename || `yahoo-gainers-${gainersData.date}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyPrompt = () => {
    const prompt = `Analyze the Yahoo Finance top gainers data across multiple trading days. Identify which stocks show consistent momentum and potential for continued growth. Look for patterns in sectors, market caps, and performance metrics over time. Compare daily performance to spot recurring winners and emerging trends. Provide investment insights and recommendations based on the historical data patterns.`;
    navigator.clipboard.writeText(prompt);
  };

  const formatTabDate = (dateString) => {
    // Ensure date is interpreted in local timezone by adding time component
    const date = new Date(dateString + 'T12:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <Box minH="100vh" bg="#191414">
        <Center h="50vh">
          <VStack spacing={4}>
            <Spinner size="xl" color="#1DB954" thickness="4px" />
            <Text color="gray.300">Loading Yahoo Gainers data...</Text>
          </VStack>
        </Center>
      </Box>
    );
  }

  if (error) {
    return (
      <Box minH="100vh" bg="#191414">
        <Container maxW="7xl" py={8}>
          <Card bg="rgba(239, 68, 68, 0.1)" borderColor="rgba(239, 68, 68, 0.3)">
            <CardBody>
              <HStack color="red.300">
                <Text>⚠️</Text>
                <Text>{error}</Text>
              </HStack>
            </CardBody>
          </Card>
        </Container>
      </Box>
    );
  }

  if (!allGainersData || allGainersData.length === 0) return null;

  // Component to render a single day's data
  const DayDataPanel = ({ gainersData }) => {
    // Calculate some statistics
    const avgChangePercent = gainersData.stocks.reduce((sum, stock) => sum + stock.changePercent.raw, 0) / gainersData.stocks.length;
    const topGainer = gainersData.stocks[0];

    return (
      <VStack spacing={6} align="stretch">
        {/* Statistics Cards */}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          <Card bg="#1a1a1a" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Top Performer</StatLabel>
                <StatNumber color="#10b981" fontSize="xl">
                  {topGainer.symbol}
                </StatNumber>
                <StatHelpText color="gray.400">
                  <StatArrow type="increase" />
                  {topGainer.changePercent.display} gain
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Average Gain</StatLabel>
                <StatNumber color="#10b981" fontSize="xl">
                  +{avgChangePercent.toFixed(2)}%
                </StatNumber>
                <StatHelpText color="gray.400">
                  Across all gainers
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="#1a1a1a" borderColor="#2a2a2a">
            <CardBody>
              <Stat>
                <StatLabel color="gray.400">Total Gainers</StatLabel>
                <StatNumber color="#1DB954" fontSize="xl">
                  {gainersData.totalStocks}
                </StatNumber>
                <StatHelpText color="gray.400">
                  <HStack spacing={2}>
                    <Icon as={FaCalendar} />
                    <Text>{formatDate(gainersData.timestamp)}</Text>
                  </HStack>
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        {/* Gainers Table */}
        <Card bg="#1a1a1a" borderColor="#2a2a2a">
          <CardBody>
            <VStack spacing={4} align="stretch">
              <HStack justify="space-between" align="center">
                <Heading size="md" color="white">
                  <HStack>
                    <Icon as={FaTrophy} color="#10b981" />
                    <Text>Top Gainers Breakdown</Text>
                  </HStack>
                </Heading>
                <Button
                  leftIcon={<FaDownload />}
                  onClick={() => downloadJSON(gainersData)}
                  bg="#1DB954"
                  color="white"
                  size="sm"
                  _hover={{ bg: '#1ed760' }}
                >
                  Download JSON
                </Button>
              </HStack>

              <Box overflowX="auto">
                <Table variant="simple" size="sm">
                  <Thead>
                    <Tr>
                      <Th color="gray.400" borderColor="#2a2a2a">Rank</Th>
                      <Th color="gray.400" borderColor="#2a2a2a">Symbol</Th>
                      <Th color="gray.400" borderColor="#2a2a2a">Company</Th>
                      <Th color="gray.400" borderColor="#2a2a2a" isNumeric>Price</Th>
                      <Th color="gray.400" borderColor="#2a2a2a" isNumeric>Change</Th>
                      <Th color="gray.400" borderColor="#2a2a2a" isNumeric>% Change</Th>
                      <Th color="gray.400" borderColor="#2a2a2a">Market Cap</Th>
                      <Th color="gray.400" borderColor="#2a2a2a">52W Change</Th>
                      <Th color="gray.400" borderColor="#2a2a2a" isNumeric>P/E Ratio</Th>
                      <Th color="gray.400" borderColor="#2a2a2a">Volume</Th>
                      <Th color="gray.400" borderColor="#2a2a2a">Link</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {gainersData.stocks.map((stock, index) => (
                      <Tr
                        key={stock.symbol}
                        _hover={{ bg: '#121212' }}
                        transition="all 0.2s"
                      >
                        <Td borderColor="#2a2a2a">
                          <Badge colorScheme={index === 0 ? 'yellow' : index === 1 ? 'gray' : 'orange'}>
                            #{index + 1}
                          </Badge>
                        </Td>
                        <Td borderColor="#2a2a2a">
                          <Text fontWeight="bold" color="#1DB954" fontSize="md">
                            {stock.symbol}
                          </Text>
                        </Td>
                        <Td borderColor="#2a2a2a">
                          <Text color="gray.300" fontSize="sm" maxW="200px" isTruncated>
                            {stock.name}
                          </Text>
                        </Td>
                        <Td borderColor="#2a2a2a" isNumeric>
                          <Text color="white" fontWeight="medium">
                            ${stock.price.display}
                          </Text>
                        </Td>
                        <Td borderColor="#2a2a2a" isNumeric>
                          <Text color="#10b981">
                            {stock.change.display}
                          </Text>
                        </Td>
                        <Td borderColor="#2a2a2a" isNumeric>
                          <Badge colorScheme="green" fontSize="sm">
                            {stock.changePercent.display}
                          </Badge>
                        </Td>
                        <Td borderColor="#2a2a2a">
                          <Text color="gray.300" fontSize="sm">
                            {stock.marketCap.display}
                          </Text>
                        </Td>
                        <Td borderColor="#2a2a2a">
                          <Badge
                            colorScheme={stock.fiftyTwoWeekChange.display.includes('-') ? 'red' : 'green'}
                            fontSize="xs"
                          >
                            {stock.fiftyTwoWeekChange.display}
                          </Badge>
                        </Td>
                        <Td borderColor="#2a2a2a" isNumeric>
                          <Text color="gray.400" fontSize="sm">
                            {stock.peRatio}
                          </Text>
                        </Td>
                        <Td borderColor="#2a2a2a">
                          <Text color="gray.400" fontSize="sm">
                            {stock.volume.display}
                          </Text>
                        </Td>
                        <Td borderColor="#2a2a2a">
                          <Link
                            href={`https://finance.yahoo.com/quote/${stock.symbol}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            color="#1DB954"
                            _hover={{ color: '#1ed760' }}
                          >
                            <Icon as={FaExternalLinkAlt} />
                          </Link>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </Box>
            </VStack>
          </CardBody>
        </Card>
      </VStack>
    );
  };

  return (
    <Box minH="100vh" bg="#191414">
      <Container maxW="7xl" py={8}>
        <VStack spacing={8} align="stretch">
          {/* Breadcrumb */}
          <HStack spacing={2} fontSize="sm" color="gray.400">
            <Link as={RouterLink} to="/news" color="#1DB954" _hover={{ textDecoration: 'underline' }}>
              News Hub
            </Link>
            <Text>›</Text>
            <Text color="white">Yahoo Finance Top Gainers</Text>
          </HStack>

          {/* Header */}
          <VStack spacing={4}>
            <Box
              w={16}
              h={16}
              bg="linear-gradient(to right, #10b981, #059669)"
              borderRadius="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Icon as={FaTrophy} boxSize={8} color="white" />
            </Box>

            <Heading
              as="h1"
              size="2xl"
              bgGradient="linear(to-r, #10b981, #059669)"
              bgClip="text"
              textAlign="center"
            >
              Yahoo Finance Top Gainers
            </Heading>

            <Text fontSize="lg" color="gray.300" textAlign="center" maxW="3xl">
              Comprehensive tracking of the biggest stock market winners across multiple trading days. Discover which stocks are making major moves
              and identify potential investment opportunities based on market momentum and historical performance patterns.
            </Text>

            <HStack spacing={4} flexWrap="wrap" justify="center">
              <Badge colorScheme="green" fontSize="sm" px={3} py={1}>
                <HStack spacing={2}>
                  <Icon as={FaFire} />
                  <Text>{allGainersData.length} trading days tracked</Text>
                </HStack>
              </Badge>
              <Badge colorScheme="gray" fontSize="sm" px={3} py={1}>
                <HStack spacing={2}>
                  <Icon as={FaCalendar} />
                  <Text>Latest: {formatTabDate(allGainersData[0].date)}</Text>
                </HStack>
              </Badge>
              <Button
                leftIcon={<Icon as={FaSync} />}
                onClick={() => fetchAllGainersData(true)}
                isLoading={refreshing}
                loadingText="Refreshing..."
                bg="#1DB954"
                color="white"
                size="sm"
                _hover={{ bg: '#1ed760' }}
                variant="solid"
              >
                Refresh Data
              </Button>
            </HStack>
          </VStack>

          {/* AI Prompt Section */}
          <Card bg="rgba(16, 185, 129, 0.05)" borderColor="rgba(16, 185, 129, 0.3)">
            <CardBody>
              <HStack align="start" spacing={4}>
                <Box
                  w={10}
                  h={10}
                  bg="linear-gradient(to right, #10b981, #059669)"
                  borderRadius="lg"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  flexShrink={0}
                >
                  <Icon as={FaChartLine} color="white" />
                </Box>
                <VStack align="start" spacing={3} flex={1}>
                  <Heading size="md" color="white">
                    AI Market Analysis Prompt
                  </Heading>
                  <Text fontSize="sm" color="gray.300">
                    Use this prompt with AI tools like ChatGPT or Claude to analyze the Yahoo Gainers data across multiple trading days for investment insights:
                  </Text>
                  <Box
                    bg="#121212"
                    borderColor="#2a2a2a"
                    borderWidth="1px"
                    borderRadius="lg"
                    p={4}
                    w="full"
                  >
                    <Text fontSize="sm" color="gray.200" fontFamily="mono">
                      Analyze the Yahoo Finance top gainers data across multiple trading days. Identify which stocks show consistent momentum and potential for continued growth. Look for patterns in sectors, market caps, and performance metrics over time. Compare daily performance to spot recurring winners and emerging trends. Provide investment insights and recommendations based on the historical data patterns.
                    </Text>
                  </Box>
                  <Button
                    leftIcon={<FaCopy />}
                    onClick={copyPrompt}
                    bg="#1DB954"
                    color="white"
                    size="sm"
                    _hover={{ bg: '#1ed760' }}
                  >
                    Copy Prompt
                  </Button>
                </VStack>
              </HStack>
            </CardBody>
          </Card>

          {/* Tabs for different days */}
          <Tabs variant="soft-rounded" colorScheme="green">
            <TabList flexWrap="wrap" gap={2} mb={6} justifyContent="center">
              {allGainersData.map((data, index) => (
                <Tab
                  key={data.date}
                  color="gray.400"
                  _selected={{
                    color: 'white',
                    bg: '#1DB954',
                    fontWeight: 'bold'
                  }}
                  _hover={{
                    bg: index === 0 ? '#1DB954' : 'rgba(29, 185, 84, 0.2)',
                    color: 'white'
                  }}
                  px={6}
                  py={3}
                  fontSize="sm"
                >
                  <VStack spacing={0}>
                    <Text>{formatTabDate(data.date)}</Text>
                    {index === 0 && (
                      <Badge colorScheme="yellow" fontSize="xs" mt={1}>
                        Latest
                      </Badge>
                    )}
                  </VStack>
                </Tab>
              ))}
            </TabList>

            <TabPanels>
              {allGainersData.map((data) => (
                <TabPanel key={data.date} px={0}>
                  <DayDataPanel gainersData={data} />
                </TabPanel>
              ))}
            </TabPanels>
          </Tabs>

          {/* Footer */}
          <Box textAlign="center" pt={8} borderTop="1px solid" borderColor="#2a2a2a">
            <Text fontSize="sm" color="gray.500" mb={2}>
              Data sourced from Yahoo Finance • <Link
                href={allGainersData[0].url}
                target="_blank"
                rel="noopener noreferrer"
                color="#1DB954"
                _hover={{ textDecoration: 'underline' }}
              >
                View on Yahoo Finance
              </Link>
            </Text>
            <Text fontSize="xs" color="gray.500" mb={4}>
              Market data is for informational purposes only. Past performance does not guarantee future results.
            </Text>
            <Button
              as={RouterLink}
              to="/news"
              leftIcon={<FaArrowLeft />}
              variant="ghost"
              color="#1DB954"
              _hover={{ bg: 'rgba(29, 185, 84, 0.1)' }}
            >
              Back to News Hub
            </Button>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};

export default YahooGainers;
