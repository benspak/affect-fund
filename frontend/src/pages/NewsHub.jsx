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
  Flex,
  Icon,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  IconButton
} from '@chakra-ui/react';
import {
  FaBars,
  FaCrown,
  FaTrophy
} from 'react-icons/fa';

const NewsHub = () => {
  const { isOpen: isMobileMenuOpen, onOpen: onMobileMenuOpen, onClose: onMobileMenuClose } = useDisclosure();
  const [entrepreneurArticles, setEntrepreneurArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load entrepreneur articles
    const API_BASE_URL = process.env.NODE_ENV === 'production' ? 'https://affect-fund-backend.onrender.com' : 'http://localhost:5001'
    fetch(`${API_BASE_URL}/api/data/entrepreneur-articles`)
      .then(res => res.json())
      .then(data => {
        setEntrepreneurArticles(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load entrepreneur articles:', err);
        setLoading(false);
      });
  }, []);


  const newsCategories = [
    {
      title: 'Entrepreneur Magazine',
      description: 'Latest entrepreneurship insights, startup stories, and business strategies from Entrepreneur Magazine.',
      href: '/news/entrepreneur',
      icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.5 9.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 14l3-3 3 3 5-5',
      color: 'from-red-500 to-red-600',
      available: true,
      articleCount: entrepreneurArticles.length
    },
    {
      title: 'LinkedIn News',
      description: 'Business and technology news curated from LinkedIn, featuring the latest industry insights and trends.',
      href: '/news/linkedin',
      icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.5 9.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 14l3-3 3 3 5-5',
      color: 'from-blue-500 to-blue-600',
      available: true,
      articleCount: 1436
    },
    {
      title: 'CoinTelegraph',
      description: 'Latest cryptocurrency and blockchain news, market analysis, and Web3 developments.',
      href: '/news/cointelegraph',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
      color: 'from-orange-500 to-orange-600',
      available: true,
      articleCount: 315
    },
    {
      title: 'HackerNoon Finance',
      description: 'Fintech insights, financial technology trends, and startup funding stories from HackerNoon.',
      href: '/news/hackernoon-finance',
      icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
      color: 'from-purple-500 to-purple-600',
      available: true,
      articleCount: 234
    },
    {
      title: 'Yahoo Finance Top Gainers',
      description: 'Real-time tracking of the biggest stock market winners and momentum plays.',
      href: '/news/yahoo-gainers',
      icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
      color: 'from-green-500 to-green-600',
      available: true,
      articleCount: 19
    },
    {
      title: 'Startup News',
      description: 'Entrepreneurship, funding rounds, startup launches, and founder success stories.',
      href: '/news/startups',
      icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
      color: 'from-purple-500 to-purple-600',
      available: false
    },
    {
      title: 'Tech Industry',
      description: 'Software development, AI advancements, tech company updates, and industry analysis.',
      href: '/news/tech',
      icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      color: 'from-green-500 to-green-600',
      available: false
    },
    {
      title: 'Market Analysis',
      description: 'Financial markets, investment trends, economic indicators, and market predictions.',
      href: '/news/markets',
      icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
      color: 'from-indigo-500 to-indigo-600',
      available: false
    },
    {
      title: 'AI & Innovation',
      description: 'Artificial intelligence breakthroughs, emerging technologies, and innovation trends.',
      href: '/news/ai',
      icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
      color: 'from-teal-500 to-teal-600',
      available: false
    }
  ];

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
                bg="#1DB954"
                color="white"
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
                bg="#1DB954"
                color="white"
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
      <div style={{
        background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)',
        borderBottom: '2px solid #1d4ed8',
        padding: '0.75rem 0'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap'
        }}>
          <span style={{
            backgroundColor: 'white',
            color: '#1e40af',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            fontWeight: 'bold',
            fontSize: '0.75rem'
          }}>
            MARKET NEWS
          </span>
          <p style={{
            color: 'white',
            fontSize: '0.875rem',
            fontWeight: '500',
            textAlign: 'center',
            margin: 0
          }}>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {/* Page Title */}
            <div style={{ textAlign: 'center' }}>
              <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'white' }}>
                The Alpha
              </h1>
              <p style={{ fontSize: '1.125rem', color: '#d1d5db', marginBottom: '2rem', maxWidth: '56rem', margin: '0 auto' }}>
                Stay ahead with curated insights from top sources. From entrepreneurship strategies to
                market trends, we aggregate the most valuable information for founders and investors.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '0.5rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  backgroundColor: 'rgba(29, 185, 84, 0.2)',
                  color: '#1DB954',
                  border: '1px solid rgba(29, 185, 84, 0.3)'
                }}>
                  <svg style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Manual Updates
                </span>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '0.5rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  backgroundColor: 'rgba(59, 130, 246, 0.2)',
                  color: '#60a5fa',
                  border: '1px solid rgba(59, 130, 246, 0.3)'
                }}>
                  <svg style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Curated Content
                </span>
              </div>
            </div>

            {/* News Categories Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              {newsCategories.map((category, index) => {
                const isAvailable = category.available;
                const CardComponent = isAvailable ? RouterLink : 'div';

                return (
                  <CardComponent
                    key={category.title}
                    to={isAvailable ? category.href : undefined}
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '0.75rem',
                      border: '1px solid #374151',
                      backgroundColor: '#1a1a1a',
                      opacity: isAvailable ? 1 : 0.5,
                      cursor: isAvailable ? 'pointer' : 'not-allowed',
                      textDecoration: 'none',
                      display: 'block',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      if (isAvailable) {
                        e.currentTarget.style.borderColor = '#1DB954';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(29, 185, 84, 0.1)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (isAvailable) {
                        e.currentTarget.style.borderColor = '#374151';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }
                    }}
                  >
                    <div style={{ position: 'relative', padding: '1.5rem' }}>
                      {/* Icon */}
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '3rem',
                        height: '3rem',
                        borderRadius: '0.5rem',
                        background: `linear-gradient(to right, ${category.color.includes('red') ? '#ef4444, #dc2626' :
                          category.color.includes('blue') ? '#3b82f6, #2563eb' :
                          category.color.includes('orange') ? '#f97316, #ea580c' :
                          category.color.includes('purple') ? '#a855f7, #9333ea' :
                          category.color.includes('green') ? '#10b981, #059669' :
                          category.color.includes('teal') ? '#14b8a6, #0d9488' :
                          category.color.includes('indigo') ? '#6366f1, #4f46e5' : '#6b7280, #4b5563'})`,
                        marginBottom: '1rem'
                      }}>
                        <svg style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
                        </svg>
                      </div>

                      {/* Title */}
                      <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: 'white',
                        marginBottom: '0.5rem',
                        transition: 'color 0.3s'
                      }}>
                        {category.title}
                      </h3>

                      {/* Description */}
                      <p style={{
                        color: '#9ca3af',
                        fontSize: '0.875rem',
                        marginBottom: '1rem',
                        lineHeight: '1.5'
                      }}>
                        {category.description}
                      </p>

                      {/* Footer */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {isAvailable ? (
                          <>
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              padding: '0.25rem 0.75rem',
                              borderRadius: '9999px',
                              fontSize: '0.75rem',
                              fontWeight: '500',
                              backgroundColor: 'rgba(29, 185, 84, 0.2)',
                              color: '#1DB954',
                              border: '1px solid rgba(29, 185, 84, 0.3)'
                            }}>
                              <svg style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                              </svg>
                              Available
                            </span>
                            {category.articleCount && (
                              <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                                {category.articleCount} articles
                              </span>
                            )}
                          </>
                        ) : (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            backgroundColor: 'rgba(75, 85, 99, 0.5)',
                            color: '#6b7280',
                            border: '1px solid rgba(75, 85, 99, 0.5)'
                          }}>
                            <svg style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Coming Soon
                          </span>
                        )}
                      </div>
                    </div>
                  </CardComponent>
                );
              })}
            </div>

            {/* Additional Info */}
            <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid #374151' }}>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>
                Affect.fund The Alpha aggregates content from trusted sources to keep investors informed
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', color: '#4b5563' }}>
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <svg style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Quality Filtered
                </span>
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <svg style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Fast Loading
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Box>
  );
};

export default NewsHub;
