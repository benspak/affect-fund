import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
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
  Image,
  Badge,
  Link,
  Spinner,
  Center,
  Divider
} from '@chakra-ui/react';
import { FaArrowLeft, FaDownload, FaCopy, FaExternalLinkAlt, FaCalendar, FaEye } from 'react-icons/fa';

const CoinTelegraphNews = () => {
  const [newsData, setNewsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 25; // Show 25 articles per page

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const API_BASE_URL = process.env.NODE_ENV === 'production' ? 'https://affect-fund-backend.onrender.com' : 'http://localhost:5001'
        const response = await fetch(`${API_BASE_URL}/api/data/cointelegraph-articles`);
        if (!response.ok) {
          throw new Error('Failed to fetch CoinTelegraph news data');
        }
        const data = await response.json();
        setNewsData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const downloadJSON = () => {
    if (!newsData) return;
    const dataStr = JSON.stringify(newsData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cointelegraph-news-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyPrompt = () => {
    const prompt = `Draw industry and crypto market insights from the coin Telegraph article data. Identify coins, tokens and other web 3 projects to invest in.`;
    navigator.clipboard.writeText(prompt);
  };

  if (loading) {
    return (
      <Box minH="100vh" bg="#191414">
        <Center h="50vh">
          <VStack spacing={4}>
            <Spinner size="xl" color="#f97316" thickness="4px" />
            <Text color="gray.300">Loading CoinTelegraph news...</Text>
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

  if (!newsData) return null;

  // Calculate pagination
  const totalPages = Math.ceil(newsData.articles.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const endIndex = startIndex + articlesPerPage;
  const currentArticles = newsData.articles.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
            <Text color="white">CoinTelegraph</Text>
          </HStack>

          {/* Header */}
          <VStack spacing={4}>
            <Box
              w={16}
              h={16}
              bg="linear-gradient(to right, #f97316, #ea580c)"
              borderRadius="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Text fontSize="3xl">₿</Text>
            </Box>

            <Heading
              as="h1"
              size="2xl"
              bgGradient="linear(to-r, #f97316, #ea580c)"
              bgClip="text"
              textAlign="center"
            >
              CoinTelegraph News
            </Heading>

            <Text fontSize="lg" color="gray.300" textAlign="center" maxW="3xl">
              Latest cryptocurrency and blockchain news, market analysis, and Web3 developments
              from CoinTelegraph. Stay updated with the crypto industry's most important stories.
            </Text>

            <HStack spacing={4} flexWrap="wrap" justify="center">
              <Badge colorScheme="orange" fontSize="sm" px={3} py={1}>
                {newsData.metadata.totalArticles} total articles
              </Badge>
              <Badge colorScheme="green" fontSize="sm" px={3} py={1}>
                Page {currentPage} of {totalPages}
              </Badge>
              <Badge colorScheme="gray" fontSize="sm" px={3} py={1}>
                Last updated: {formatDate(newsData.metadata.exportedAt)}
              </Badge>
              <Button
                leftIcon={<FaDownload />}
                onClick={downloadJSON}
                bg="#1DB954"
                color="white"
                size="sm"
                _hover={{ bg: '#1ed760' }}
              >
                Download JSON
              </Button>
            </HStack>
          </VStack>

          {/* AI Prompt Section */}
          <Card bg="rgba(249, 115, 22, 0.05)" borderColor="rgba(249, 115, 22, 0.3)">
            <CardBody>
              <HStack align="start" spacing={4}>
                <Box
                  w={10}
                  h={10}
                  bg="linear-gradient(to right, #f97316, #eab308)"
                  borderRadius="lg"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  flexShrink={0}
                >
                  <Text fontSize="xl">₿</Text>
                </Box>
                <VStack align="start" spacing={3} flex={1}>
                  <Heading size="md" color="white">
                    AI Crypto Analysis Prompt
                  </Heading>
                  <Text fontSize="sm" color="gray.300">
                    Use this prompt with AI tools like ChatGPT or Claude to analyze the CoinTelegraph data for crypto investment insights:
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
                      Draw industry and crypto market insights from the coin Telegraph article data. Identify coins, tokens and other web 3 projects to invest in.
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

          {/* News Articles - Paginated */}
          <VStack spacing={4} align="stretch">
            {currentArticles.map((article, index) => (
              <Card
                key={article.id}
                bg="#1a1a1a"
                borderColor="#2a2a2a"
                transition="all 0.3s"
                _hover={{
                  borderColor: '#1DB954',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 10px 25px rgba(29, 185, 84, 0.1)'
                }}
              >
                <CardBody>
                  <VStack spacing={4} align="stretch">
                    {/* Header */}
                    <HStack justify="space-between" flexWrap="wrap">
                      <HStack spacing={4}>
                        <HStack spacing={2}>
                          <FaCalendar size={14} color="#6b7280" />
                          <Text fontSize="sm" color="gray.400">
                            {formatDate(article.dateTime)}
                          </Text>
                        </HStack>
                        <Badge colorScheme="orange" fontSize="xs">
                          {new Date(article.dateTime).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric'
                          })}
                        </Badge>
                        <Badge colorScheme="blue" fontSize="xs">
                          {article.category}
                        </Badge>
                      </HStack>
                      <HStack spacing={2} fontSize="xs" color="gray.500">
                        <FaEye />
                        <Text>{article.views} views</Text>
                      </HStack>
                    </HStack>

                    {/* Article Content */}
                    <HStack spacing={4} align="start">
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        w={{ base: 'full', lg: '200px' }}
                        h={{ base: '200px', lg: '150px' }}
                        objectFit="cover"
                        borderRadius="lg"
                      />

                      <VStack align="start" spacing={3} flex={1}>
                        <Heading size="md" color="white" _hover={{ color: '#1DB954' }}>
                          {article.title}
                        </Heading>

                        <Text fontSize="sm" color="gray.400" noOfLines={3}>
                          {article.text}
                        </Text>

                        <HStack justify="space-between" w="full">
                          <HStack spacing={2}>
                            <Text fontSize="xs" color="gray.500">By</Text>
                            <Link
                              href={article.authorUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              fontSize="sm"
                              color="gray.400"
                              _hover={{ color: '#1DB954' }}
                            >
                              {article.author}
                            </Link>
                          </HStack>

                          <Link
                            href={article.articleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            color="#1DB954"
                            fontSize="sm"
                            fontWeight="medium"
                            _hover={{ color: '#1ed760' }}
                          >
                            <HStack>
                              <Text>Read on CoinTelegraph</Text>
                              <FaExternalLinkAlt size={12} />
                            </HStack>
                          </Link>
                        </HStack>
                      </VStack>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>
            ))}
          </VStack>

          {/* Pagination Controls */}
          <Card bg="#1a1a1a" borderColor="#2a2a2a">
            <CardBody>
              <HStack justify="space-between" align="center" flexWrap="wrap" gap={4}>
                <Text color="gray.400" fontSize="sm">
                  Showing {startIndex + 1}-{Math.min(endIndex, newsData.articles.length)} of {newsData.articles.length} articles
                </Text>
                <HStack spacing={2}>
                  <Button
                    size="sm"
                    onClick={() => handlePageChange(1)}
                    isDisabled={currentPage === 1}
                    bg="#1a1a1a"
                    borderColor="#2a2a2a"
                    color="gray.300"
                    _hover={{ bg: '#2a2a2a' }}
                  >
                    First
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    isDisabled={currentPage === 1}
                    bg="#1a1a1a"
                    borderColor="#2a2a2a"
                    color="gray.300"
                    _hover={{ bg: '#2a2a2a' }}
                  >
                    Previous
                  </Button>
                  <HStack spacing={1}>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <Button
                          key={pageNum}
                          size="sm"
                          onClick={() => handlePageChange(pageNum)}
                          bg={currentPage === pageNum ? '#1DB954' : '#1a1a1a'}
                          color={currentPage === pageNum ? 'white' : 'gray.300'}
                          borderColor={currentPage === pageNum ? '#1DB954' : '#2a2a2a'}
                          _hover={{ bg: currentPage === pageNum ? '#1ed760' : '#2a2a2a' }}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </HStack>
                  <Button
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    isDisabled={currentPage === totalPages}
                    bg="#1a1a1a"
                    borderColor="#2a2a2a"
                    color="gray.300"
                    _hover={{ bg: '#2a2a2a' }}
                  >
                    Next
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handlePageChange(totalPages)}
                    isDisabled={currentPage === totalPages}
                    bg="#1a1a1a"
                    borderColor="#2a2a2a"
                    color="gray.300"
                    _hover={{ bg: '#2a2a2a' }}
                  >
                    Last
                  </Button>
                </HStack>
              </HStack>
            </CardBody>
          </Card>

          {/* Footer */}
          <Box textAlign="center" pt={8} borderTop="1px solid" borderColor="#2a2a2a">
            <Text fontSize="sm" color="gray.500">
              Data sourced from CoinTelegraph • Source: {newsData.metadata.source}
            </Text>
            <Button
              as={RouterLink}
              to="/news"
              leftIcon={<FaArrowLeft />}
              mt={4}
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

export default CoinTelegraphNews;
