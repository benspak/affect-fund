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
  Center,
  Wrap,
  WrapItem
} from '@chakra-ui/react';
import { FaArrowLeft, FaDownload, FaCopy, FaExternalLinkAlt, FaClock } from 'react-icons/fa';

const HackerNoonFinance = () => {
  const [newsData, setNewsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const API_BASE_URL = process.env.NODE_ENV === 'production' ? 'https://affect-fund-backend.onrender.com' : 'http://localhost:5001'
        const response = await fetch(`${API_BASE_URL}/api/data/hackernoon-finance-articles`);
        if (!response.ok) {
          throw new Error('Failed to fetch HackerNoon Finance news data');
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
    if (!dateString) return 'Date not available';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTagColor = (index) => {
    const colors = ['purple', 'blue', 'green', 'orange', 'red', 'teal', 'cyan', 'pink'];
    return colors[index % colors.length];
  };

  // Get unique tags for filtering
  const allTags = newsData ? Array.from(new Set(
    newsData.articles.flatMap(article => article.tags.map(tag => tag.name))
  )) : [];
  const tags = ['All', ...allTags];

  // Filter articles based on search and tag
  const filteredArticles = newsData ? newsData.articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesTag = selectedTag === 'All' || article.tags.some(tag => tag.name === selectedTag);
    return matchesSearch && matchesTag;
  }) : [];

  const downloadJSON = () => {
    if (!newsData) return;
    const dataStr = JSON.stringify(newsData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hackernoon-finance-news-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyPrompt = () => {
    const prompt = `Analyze the HackerNoon Finance article data to identify fintech trends, investment opportunities, and emerging financial technologies. Focus on startup funding, financial innovation, and market insights.`;
    navigator.clipboard.writeText(prompt);
  };

  if (loading) {
    return (
      <Box minH="100vh" bg="#191414">
        <Center h="50vh">
          <VStack spacing={4}>
            <Spinner size="xl" color="#a855f7" thickness="4px" />
            <Text color="gray.300">Loading HackerNoon Finance news...</Text>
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
            <Text color="white">HackerNoon Finance</Text>
          </HStack>

          {/* Header */}
          <VStack spacing={4}>
            <Box
              w={16}
              h={16}
              bg="linear-gradient(to right, #a855f7, #9333ea)"
              borderRadius="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Text fontSize="3xl">📊</Text>
            </Box>

            <Heading
              as="h1"
              size="2xl"
              bgGradient="linear(to-r, #a855f7, #9333ea)"
              bgClip="text"
              textAlign="center"
            >
              HackerNoon Finance
            </Heading>

            <Text fontSize="lg" color="gray.300" textAlign="center" maxW="3xl">
              Latest fintech insights, financial technology trends, and startup funding stories
              from HackerNoon's Finance section. Stay updated with the fintech industry's most important developments.
            </Text>

            <HStack spacing={4} flexWrap="wrap" justify="center">
              <Badge colorScheme="purple" fontSize="sm" px={3} py={1}>
                {newsData.metadata.totalArticles} articles loaded
              </Badge>
              <Badge colorScheme="gray" fontSize="sm" px={3} py={1}>
                Last updated: {formatDate(newsData.metadata.scrapedAt)}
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
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  bg="#121212"
                  borderColor="#2a2a2a"
                  color="white"
                  _hover={{ borderColor: '#1DB954' }}
                  _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                >
                  {tags.map(tag => (
                    <option key={tag} value={tag} style={{ background: '#121212' }}>
                      {tag}
                    </option>
                  ))}
                </Select>
              </Grid>
              <Text mt={4} fontSize="sm" color="gray.400">
                Showing {filteredArticles.length} of {newsData.metadata.totalArticles} articles
              </Text>
            </CardBody>
          </Card>

          {/* AI Prompt Section */}
          <Card bg="rgba(168, 85, 247, 0.05)" borderColor="rgba(168, 85, 247, 0.3)">
            <CardBody>
              <HStack align="start" spacing={4}>
                <Box
                  w={10}
                  h={10}
                  bg="linear-gradient(to right, #a855f7, #6366f1)"
                  borderRadius="lg"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  flexShrink={0}
                >
                  <Text fontSize="xl">📊</Text>
                </Box>
                <VStack align="start" spacing={3} flex={1}>
                  <Heading size="md" color="white">
                    AI Fintech Analysis Prompt
                  </Heading>
                  <Text fontSize="sm" color="gray.300">
                    Use this prompt with AI tools like ChatGPT or Claude to analyze the HackerNoon Finance data for fintech insights:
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
                      Analyze the HackerNoon Finance article data to identify fintech trends, investment opportunities, and emerging financial technologies. Focus on startup funding, financial innovation, and market insights.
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

          {/* News Articles */}
          <VStack spacing={4} align="stretch">
            {filteredArticles.map((article, index) => (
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
                    {/* Tags */}
                    <Wrap spacing={2}>
                      {article.tags.map((tag, tagIndex) => (
                        <WrapItem key={tagIndex}>
                          <Badge colorScheme={getTagColor(tagIndex)} fontSize="xs">
                            {tag.name}
                          </Badge>
                        </WrapItem>
                      ))}
                      <WrapItem ml="auto">
                        <Text fontSize="xs" color="gray.500">
                          {formatDate(article.scrapedAt)}
                        </Text>
                      </WrapItem>
                    </Wrap>

                    {/* Article Content */}
                    <HStack spacing={4} align="start">
                      <Image
                        src={article.image.url}
                        alt={article.image.alt}
                        w={{ base: 'full', lg: '200px' }}
                        h={{ base: '200px', lg: '150px' }}
                        objectFit="cover"
                        borderRadius="lg"
                        fallbackSrc="/logo.png"
                      />

                      <VStack align="start" spacing={3} flex={1}>
                        <Heading size="md" color="white" _hover={{ color: '#1DB954' }}>
                          {article.title}
                        </Heading>

                        {article.excerpt && (
                          <Text fontSize="sm" color="gray.400" noOfLines={3}>
                            {article.excerpt}
                          </Text>
                        )}

                        <HStack justify="space-between" w="full" flexWrap="wrap">
                          <HStack spacing={2}>
                            {article.author.name && (
                              <>
                                <Text fontSize="xs" color="gray.500">By</Text>
                                <Text fontSize="sm" color="gray.400">
                                  {article.author.name}
                                </Text>
                              </>
                            )}
                            {article.readingTime && (
                              <HStack spacing={1} fontSize="xs" color="gray.500">
                                <FaClock size={10} />
                                <Text>{article.readingTime}</Text>
                              </HStack>
                            )}
                          </HStack>

                          <Link
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            color="#1DB954"
                            fontSize="sm"
                            fontWeight="medium"
                            _hover={{ color: '#1ed760' }}
                          >
                            <HStack>
                              <Text>Read on HackerNoon</Text>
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

          {/* No Results */}
          {filteredArticles.length === 0 && (
            <Center py={12}>
              <VStack spacing={4}>
                <Text fontSize="4xl">😕</Text>
                <Heading size="lg" color="white">No articles found</Heading>
                <Text color="gray.400">Try adjusting your search or filter criteria</Text>
              </VStack>
            </Center>
          )}

          {/* Footer */}
          <Box textAlign="center" pt={8} borderTop="1px solid" borderColor="#2a2a2a">
            <Text fontSize="sm" color="gray.500">
              Data sourced from HackerNoon Finance • Source: {newsData.metadata.source}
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

export default HackerNoonFinance;
