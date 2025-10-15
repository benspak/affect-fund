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
  Badge,
  Link,
  Spinner,
  Center
} from '@chakra-ui/react';
import { FaArrowLeft, FaDownload, FaCopy, FaExternalLinkAlt, FaCalendar } from 'react-icons/fa';

const LinkedInNews = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 50; // Show 50 articles per page

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const API_BASE_URL = process.env.NODE_ENV === 'production' ? 'https://affect-fund-backend.onrender.com' : 'http://localhost:5001'
        const response = await fetch(`${API_BASE_URL}/api/data/news-data`);
        if (!response.ok) {
          throw new Error('Failed to fetch news data');
        }
        const data = await response.json();

        // Sort by date in reverse chronological order (newest first)
        const sortedData = data.sort((a, b) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });

        setNewsData(sortedData);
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

  const getDateColor = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 1) return 'red';
    if (diffDays <= 7) return 'orange';
    if (diffDays <= 30) return 'blue';
    return 'gray';
  };

  const downloadJSON = () => {
    const dataStr = JSON.stringify(newsData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `linkedin-news-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyPrompt = () => {
    const prompt = `Draw industry and stock market insights from the LinkedIn news data. Identify companies to invest in.`;
    navigator.clipboard.writeText(prompt);
  };

  if (loading) {
    return (
      <Box minH="100vh" bg="#191414">
        <Center h="50vh">
          <VStack spacing={4}>
            <Spinner size="xl" color="#3b82f6" thickness="4px" />
            <Text color="gray.300">Loading LinkedIn news...</Text>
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

  // Calculate pagination
  const totalPages = Math.ceil(newsData.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const endIndex = startIndex + articlesPerPage;
  const currentArticles = newsData.slice(startIndex, endIndex);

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
            <Text color="white">LinkedIn News</Text>
          </HStack>

          {/* Header */}
          <VStack spacing={4}>
            <Box
              w={16}
              h={16}
              bg="linear-gradient(to right, #3b82f6, #2563eb)"
              borderRadius="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Text fontSize="3xl">💼</Text>
            </Box>

            <Heading
              as="h1"
              size="2xl"
              bgGradient="linear(to-r, #3b82f6, #2563eb)"
              bgClip="text"
              textAlign="center"
            >
              LinkedIn News Dashboard
            </Heading>

            <Text fontSize="lg" color="gray.300" textAlign="center" maxW="3xl">
              6 months worth of business and technology news from LinkedIn.
              Articles are sorted by date, with the most recent stories appearing first.
            </Text>

            <HStack spacing={4}>
              <Badge colorScheme="blue" fontSize="sm" px={3} py={1}>
                {newsData.length} total articles
              </Badge>
              <Badge colorScheme="green" fontSize="sm" px={3} py={1}>
                Page {currentPage} of {totalPages}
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
          <Card bg="rgba(59, 130, 246, 0.05)" borderColor="rgba(59, 130, 246, 0.3)">
            <CardBody>
              <HStack align="start" spacing={4}>
                <Box
                  w={10}
                  h={10}
                  bg="linear-gradient(to right, #3b82f6, #a855f7)"
                  borderRadius="lg"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  flexShrink={0}
                >
                  <Text fontSize="xl">💡</Text>
                </Box>
                <VStack align="start" spacing={3} flex={1}>
                  <Heading size="md" color="white">
                    AI Analysis Prompt
                  </Heading>
                  <Text fontSize="sm" color="gray.300">
                    Use this prompt with AI tools like ChatGPT or Claude to analyze the LinkedIn news data for investment insights:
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
                      Draw industry and stock market insights from the LinkedIn news data. Identify companies to invest in.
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
            {currentArticles.map((item, index) => (
              <Card
                key={`${item.date}-${startIndex + index}`}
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
                  <VStack spacing={3} align="stretch">
                    {/* Date and Badge */}
                    <HStack justify="space-between">
                      <HStack spacing={2}>
                        <FaCalendar size={14} color="#6b7280" />
                        <Text fontSize="sm" color="gray.400">
                          {formatDate(item.date)}
                        </Text>
                      </HStack>
                      <Badge colorScheme={getDateColor(item.date)} fontSize="xs">
                        {new Date(item.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </Badge>
                    </HStack>

                    {/* Title */}
                    <Heading size="md" color="white" _hover={{ color: '#1DB954' }}>
                      {item.title === "No title" ? "Untitled Article" : item.title}
                    </Heading>

                    {/* Link */}
                    <Link
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      color="#1DB954"
                      fontSize="sm"
                      fontWeight="medium"
                      _hover={{ color: '#1ed760' }}
                    >
                      <HStack>
                        <Text>Read on LinkedIn</Text>
                        <FaExternalLinkAlt size={12} />
                      </HStack>
                    </Link>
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
                  Showing {startIndex + 1}-{Math.min(endIndex, newsData.length)} of {newsData.length} articles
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
              Data sourced from LinkedIn News • Last Updated: 2025-10-03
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

export default LinkedInNews;
