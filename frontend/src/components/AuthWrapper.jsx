import React, { useState, useEffect } from 'react'
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Spinner,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  useToast
} from '@chakra-ui/react'
import {
  FaShieldAlt,
  FaEnvelope,
  FaCheckCircle,
  FaExclamationTriangle
} from 'react-icons/fa'
import apiService from '../services/api'
import EmailAuthModal from './EmailAuthModal'

function AuthWrapper({ children, onAuthSuccess }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [userEmail, setUserEmail] = useState(null)
  const [authError, setAuthError] = useState(null)
  const toast = useToast()

  useEffect(() => {
    checkAuthentication()

    // Listen for storage changes (when tokens are updated in another tab/window)
    const handleStorageChange = (e) => {
      if (e.key === 'accessToken' || e.key === 'refreshToken') {
        checkAuthentication()
      }
    }

    // Also listen for custom events from the same window
    const handleAuthUpdate = () => {
      checkAuthentication()
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('authUpdated', handleAuthUpdate)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('authUpdated', handleAuthUpdate)
    }
  }, [])

  const checkAuthentication = async () => {
    try {
      setIsLoading(true)
      setAuthError(null)

      // Check if we have tokens in localStorage
      if (apiService.isAuthenticated()) {
        try {
          // Verify the token is still valid
          await apiService.verifyTokenStatus()
          setIsAuthenticated(true)
          setUserEmail(apiService.getUserEmail())
          onAuthSuccess?.()
        } catch (error) {
          console.error('Token verification failed:', error)
          // Token is invalid, clear it
          apiService.clearTokens()
          setIsAuthenticated(false)
          setUserEmail(null)
        }
      } else {
        setIsAuthenticated(false)
      }
    } catch (error) {
      console.error('Authentication check failed:', error)
      setAuthError('Failed to verify authentication')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAuthSuccess = () => {
    setIsAuthenticated(true)
    setUserEmail(apiService.getUserEmail())
    setShowAuthModal(false)
    onAuthSuccess?.()

    toast({
      title: 'Welcome!',
      description: `Successfully authenticated as ${apiService.getUserEmail()}`,
      status: 'success',
      duration: 3000,
      isClosable: true,
    })
  }

  // Expose refresh method for external use
  const refreshAuthState = () => {
    checkAuthentication()
  }

  // Expose the refresh method globally for token verification
  useEffect(() => {
    window.refreshAuthState = refreshAuthState
    return () => {
      delete window.refreshAuthState
    }
  }, [])

  const handleLogout = () => {
    apiService.clearTokens()
    setIsAuthenticated(false)
    setUserEmail(null)
    setAuthError(null)

    toast({
      title: 'Logged Out',
      description: 'You have been logged out successfully',
      status: 'info',
      duration: 2000,
      isClosable: true,
    })
  }

  const handleShowAuthModal = () => {
    setShowAuthModal(true)
    setAuthError(null)
  }

  if (isLoading) {
    return (
      <Box minH="100vh" bg="#191414" display="flex" alignItems="center" justifyContent="center">
        <VStack spacing={4}>
          <Spinner size="xl" color="#1DB954" thickness="4px" />
          <Text color="gray.300" fontSize="lg">Verifying authentication...</Text>
        </VStack>
      </Box>
    )
  }

  if (!isAuthenticated) {
    return (
      <Box minH="100vh" bg="#191414">
        {/* Header */}
        <Box bg="#121212" borderBottom="1px solid" borderColor="#2a2a2a" py={4}>
          <Box maxW="7xl" mx="auto" px={4}>
            <HStack justify="space-between" align="center">
              <Text fontSize="xl" fontWeight="bold" color="#1DB954">
                Affect.fund
              </Text>
            </HStack>
          </Box>
        </Box>

        {/* Authentication Required Section */}
        <Box maxW="4xl" mx="auto" px={4} py={20}>
          <VStack spacing={8} textAlign="center">
            <VStack spacing={4}>
              <Icon as={FaShieldAlt} color="#1DB954" boxSize={16} />
              <Text fontSize="3xl" fontWeight="bold" color="white">
                AI Predictions Access Required
              </Text>
              <Text fontSize="lg" color="gray.300" maxW="2xl">
                To access our AI-powered investment insights and predictions,
                please authenticate with your email address for security.
              </Text>
            </VStack>

            {authError && (
              <Alert status="error" borderRadius="lg" maxW="md">
                <AlertIcon />
                <Box>
                  <AlertTitle>Authentication Error!</AlertTitle>
                  <AlertDescription>{authError}</AlertDescription>
                </Box>
              </Alert>
            )}

            <VStack spacing={6} maxW="md" w="full">
              <Button
                onClick={handleShowAuthModal}
                bg="#1DB954"
                color="white"
                _hover={{ bg: "#1ed760" }}
                _active={{ bg: "#1aa34a" }}
                size="lg"
                leftIcon={<FaEnvelope />}
                w="full"
              >
                Get Access with Email
              </Button>

              <Text color="gray.400" fontSize="sm">
                We'll send you a secure login link - no passwords required!
              </Text>
            </VStack>

            {/* Features Preview */}
            <VStack spacing={4} maxW="2xl" w="full" mt={8}>
              <Text color="gray.300" fontSize="lg" fontWeight="bold">
                What you'll get access to:
              </Text>

              <Box
                bg="rgba(29, 185, 84, 0.1)"
                p={6}
                borderRadius="xl"
                border="1px solid"
                borderColor="rgba(29, 185, 84, 0.3)"
                w="full"
              >
                <VStack spacing={4}>
                  <HStack spacing={4} align="start">
                    <Icon as={FaCheckCircle} color="#1DB954" boxSize={5} mt={1} />
                    <VStack align="start" spacing={1}>
                      <Text color="white" fontWeight="bold">
                        🤖 AI Price Predictions
                      </Text>
                      <Text color="gray.300" fontSize="sm">
                        Advanced technical analysis and price predictions for any stock symbol
                      </Text>
                    </VStack>
                  </HStack>

                  <HStack spacing={4} align="start">
                    <Icon as={FaCheckCircle} color="#1DB954" boxSize={5} mt={1} />
                    <VStack align="start" spacing={1}>
                      <Text color="white" fontWeight="bold">
                        📊 Comprehensive Analysis
                      </Text>
                      <Text color="gray.300" fontSize="sm">
                        Deep insights from market data, news sentiment, and portfolio performance
                      </Text>
                    </VStack>
                  </HStack>

                  <HStack spacing={4} align="start">
                    <Icon as={FaCheckCircle} color="#1DB954" boxSize={5} mt={1} />
                    <VStack align="start" spacing={1}>
                      <Text color="white" fontWeight="bold">
                        💡 Investment Opportunities
                      </Text>
                      <Text color="gray.300" fontSize="sm">
                        AI-identified high-potential investments and market opportunities
                      </Text>
                    </VStack>
                  </HStack>

                  <HStack spacing={4} align="start">
                    <Icon as={FaCheckCircle} color="#1DB954" boxSize={5} mt={1} />
                    <VStack align="start" spacing={1}>
                      <Text color="white" fontWeight="bold">
                        ⚡ Real-time Insights
                      </Text>
                      <Text color="gray.300" fontSize="sm">
                        Stay ahead with instant market analysis and trend identification
                      </Text>
                    </VStack>
                  </HStack>
                </VStack>
              </Box>
            </VStack>
          </VStack>
        </Box>

        {/* Email Authentication Modal */}
        <EmailAuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      </Box>
    )
  }

  // User is authenticated - show the protected content
  return (
    <Box>
      {/* Authenticated Header */}
      <Box bg="#121212" borderBottom="1px solid" borderColor="#2a2a2a" py={2}>
        <Box maxW="7xl" mx="auto" px={4}>
          <HStack justify="space-between" align="center">
            <HStack spacing={4}>
              <Text fontSize="lg" fontWeight="bold" color="#1DB954">
                Affect.fund
              </Text>
              <HStack spacing={2} bg="rgba(29, 185, 84, 0.1)" px={3} py={1} borderRadius="full">
                <Icon as={FaCheckCircle} color="#1DB954" boxSize={3} />
                <Text fontSize="sm" color="#1DB954" fontWeight="medium">
                  Authenticated
                </Text>
              </HStack>
            </HStack>

            <HStack spacing={3}>
              <Text fontSize="sm" color="gray.400">
                {userEmail}
              </Text>
              <Button
                variant="ghost"
                size="sm"
                color="gray.400"
                onClick={handleLogout}
                _hover={{ color: "white", bg: "rgba(255, 255, 255, 0.1)" }}
              >
                Logout
              </Button>
            </HStack>
          </HStack>
        </Box>
      </Box>

      {/* Protected Content */}
      {children}
    </Box>
  )
}

export default AuthWrapper
