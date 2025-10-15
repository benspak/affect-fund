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
  Grid,
  Card,
  CardBody,
  Input,
  Select,
  Image,
  Badge,
  Link,
  Spinner,
  Center
} from '@chakra-ui/react';
import { FaArrowLeft, FaDownload, FaCopy, FaExternalLinkAlt } from 'react-icons/fa';

const EntrepreneurNews = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 24; // Show 24 articles per page (3 columns x 8 rows)

  useEffect(() => {
    const API_BASE_URL = process.env.NODE_ENV === 'production' ? 'https://affect-fund-backend.onrender.com' : 'http://localhost:5001'
    fetch(`${API_BASE_URL}/api/data/entrepreneur-articles`)
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load articles:', err);
        setLoading(false);
      });
  }, []);

  // Get unique categories
  const categories = ['All', ...Array.from(new Set(articles.map(article => article.category)))];

  // Filter articles based on category and search
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const endIndex = startIndex + articlesPerPage;
  const currentArticles = filteredArticles.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  const downloadJSON = () => {
    const dataStr = JSON.stringify(articles, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `entrepreneur-articles-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyPrompt = () => {
    const prompt = `Draw entrepreneurship and startup insights from the Entrepreneur Magazine article data. Identify business trends, investment opportunities, and emerging market sectors.`;
    navigator.clipboard.writeText(prompt);
  };

  if (loading) {
    return (
      <Box minH="100vh" bg="#191414">
        <Center h="50vh">
          <VStack spacing={4}>
            <Spinner size="xl" color="#1DB954" thickness="4px" />
            <Text color="gray.400">Loading articles...</Text>
          </VStack>
        </Center>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg="#191414">
      <Container maxW="7xl" py={8}>
        <VStack spacing={8} align="stretch">
          {/* Header */}
          <VStack spacing={4}>
            <Button
              as={RouterLink}
              to="/news"
              leftIcon={<FaArrowLeft />}
              variant="ghost"
              color="#1DB954"
              _hover={{ bg: 'rgba(29, 185, 84, 0.1)' }}
              alignSelf="flex-start"
            >
              Back to The Alpha
            </Button>

            <Heading
              as="h1"
              size="2xl"
              bgGradient="linear(to-r, #ef4444, #dc2626)"
              bgClip="text"
              textAlign="center"
            >
              Entrepreneur Magazine
            </Heading>

            <Text fontSize="lg" color="gray.300" textAlign="center" maxW="4xl">
              Latest entrepreneurship insights, startup stories, and business strategies from the world's leading business publication.
            </Text>

            <HStack spacing={4}>
              <Badge colorScheme="red" fontSize="sm" px={3} py={1}>
                {articles.length} total articles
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

          {/* Filters */}
          <Card bg="#1a1a1a" borderColor="#2a2a2a">
            <CardBody>
              <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={4}>
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  bg="#121212"
                  borderColor="#2a2a2a"
                  color="white"
                  _placeholder={{ color: 'gray.400' }}
                  _hover={{ borderColor: '#1DB954' }}
                  _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                />
                <Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  bg="#121212"
                  borderColor="#2a2a2a"
                  color="white"
                  _hover={{ borderColor: '#1DB954' }}
                  _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                >
                  {categories.map(category => (
                    <option key={category} value={category} style={{ background: '#121212' }}>
                      {category}
                    </option>
                  ))}
                </Select>
              </Grid>
              <Text mt={4} fontSize="sm" color="gray.400">
                Showing {filteredArticles.length} of {articles.length} articles
              </Text>
            </CardBody>
          </Card>

          {/* AI Prompt Section */}
          <Card bg="rgba(239, 68, 68, 0.05)" borderColor="rgba(239, 68, 68, 0.3)">
            <CardBody>
              <HStack align="start" spacing={4}>
                <Box
                  w={10}
                  h={10}
                  bg="linear-gradient(to right, #ef4444, #f97316)"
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
                    AI Business Analysis Prompt
                  </Heading>
                  <Text fontSize="sm" color="gray.300">
                    Use this prompt with AI tools like ChatGPT or Claude to analyze the Entrepreneur Magazine data for business insights:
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
                      Draw entrepreneurship and startup insights from the Entrepreneur Magazine article data. Identify business trends, investment opportunities, and emerging market sectors.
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

          {/* Articles Grid - Paginated */}
          {currentArticles.length > 0 ? (
            <Grid
              templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
              gap={6}
            >
              {currentArticles.map((article) => (
                <Card
                  key={article.id}
                  as="a"
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  bg="#1a1a1a"
                  borderColor="#2a2a2a"
                  overflow="hidden"
                  transition="all 0.3s"
                  _hover={{
                    borderColor: '#1DB954',
                    transform: 'translateY(-4px)',
                    boxShadow: '0 10px 25px rgba(29, 185, 84, 0.1)'
                  }}
                  cursor="pointer"
                  textDecoration="none"
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    h="200px"
                    w="full"
                    objectFit="cover"
                  />
                  <CardBody>
                    <VStack align="start" spacing={3}>
                      <HStack spacing={2}>
                        <Badge colorScheme="red" fontSize="xs">
                          {article.category}
                        </Badge>
                        <Text fontSize="xs" color="gray.500">
                          {new Date(article.scrapedAt).toLocaleDateString()}
                        </Text>
                      </HStack>

                      <Heading size="md" color="white" noOfLines={2} _hover={{ color: '#1DB954' }}>
                        {article.title}
                      </Heading>

                      <Text fontSize="sm" color="gray.400" noOfLines={3}>
                        {article.text}
                      </Text>

                      <HStack justify="space-between" w="full" pt={2}>
                        <Text fontSize="xs" color="gray.500">
                          By {article.author}
                        </Text>
                        <FaExternalLinkAlt color="#6b7280" size={12} />
                      </HStack>
                    </VStack>
                  </CardBody>
                </Card>
              ))}
            </Grid>
          ) : (
            <Center py={12}>
              <VStack spacing={4}>
                <Text fontSize="4xl">😕</Text>
                <Heading size="lg" color="white">No articles found</Heading>
                <Text color="gray.400">Try adjusting your search or filter criteria</Text>
              </VStack>
            </Center>
          )}

          {/* Pagination Controls */}
          {filteredArticles.length > 0 && (
            <Card bg="#1a1a1a" borderColor="#2a2a2a">
              <CardBody>
                <HStack justify="space-between" align="center" flexWrap="wrap" gap={4}>
                  <Text color="gray.400" fontSize="sm">
                    Showing {startIndex + 1}-{Math.min(endIndex, filteredArticles.length)} of {filteredArticles.length} articles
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
          )}

          {/* Footer */}
          <Box textAlign="center" pt={8} borderTop="1px solid" borderColor="#2a2a2a">
            <Text fontSize="sm" color="gray.500" mb={4}>
              Articles sourced from Entrepreneur Magazine
            </Text>
            <HStack justify="center" spacing={6} fontSize="xs" color="gray.600">
              <HStack>
                <Text>✓</Text>
                <Text>Quality Filtered</Text>
              </HStack>
              <HStack>
                <Text>⚡</Text>
                <Text>Updated Daily</Text>
              </HStack>
            </HStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};

export default EntrepreneurNews;
