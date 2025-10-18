import React, { useState } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  Input,
  InputGroup,
  InputLeftElement,
  VStack,
  HStack,
  Text,
  Icon,
  Box,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Spinner,
  useToast,
  Divider
} from '@chakra-ui/react'
import {
  FaEnvelope,
  FaCheckCircle,
  FaSpinner,
  FaShieldAlt,
  FaRobot,
  FaChartLine,
  FaBrain
} from 'react-icons/fa'
import apiService from '../services/api'

function EmailAuthModal({ isOpen, onClose, onSuccess }) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [error, setError] = useState(null)
  const toast = useToast()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const result = await apiService.requestLogin(email.trim())

      if (result.success) {
        setEmailSent(true)
        toast({
          title: 'Check Your Email',
          description: 'We sent you a secure login link. Please check your inbox and spam folder.',
          status: 'success',
          duration: 5000,
          isClosable: true,
        })
      } else {
        setError(result.error || 'Failed to send login email')
      }
    } catch (error) {
      console.error('Login request error:', error)

      if (error.message.includes('429')) {
        setError('Too many requests. Please wait a moment before trying again.')
      } else if (error.message.includes('400')) {
        setError('Please enter a valid email address.')
      } else {
        setError('Failed to send login email. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setEmail('')
    setEmailSent(false)
    setError(null)
    setLoading(false)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg" isCentered>
      <ModalOverlay bg="blackAlpha.800" />
      <ModalContent bg="#1a1a1a" borderRadius="xl" border="1px solid" borderColor="#2a2a2a">
        <ModalHeader>
          <HStack spacing={3}>
            <Icon as={FaShieldAlt} color="#1DB954" boxSize={6} />
            <VStack align="start" spacing={0}>
              <Text fontSize="xl" fontWeight="bold" color="white">
                Access AI Predictions
              </Text>
              <Text fontSize="sm" color="gray.400">
                Secure email authentication required
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton color="gray.400" />

        <ModalBody pb={6}>
          {!emailSent ? (
            <VStack spacing={6} align="stretch">
              {/* Features Preview */}
              <Box
                bg="rgba(29, 185, 84, 0.1)"
                p={4}
                borderRadius="lg"
                border="1px solid"
                borderColor="rgba(29, 185, 84, 0.3)"
              >
                <VStack spacing={3}>
                  <Text color="#1DB954" fontWeight="bold" fontSize="lg">
                    🚀 What you'll get access to:
                  </Text>
                  <VStack spacing={2} align="start" w="full">
                    <HStack spacing={3}>
                      <Icon as={FaRobot} color="#1DB954" boxSize={4} />
                      <Text color="gray.300" fontSize="sm">
                        <strong>AI Price Predictions</strong> - Advanced technical analysis for any stock
                      </Text>
                    </HStack>
                    <HStack spacing={3}>
                      <Icon as={FaBrain} color="#1DB954" boxSize={4} />
                      <Text color="gray.300" fontSize="sm">
                        <strong>Comprehensive Analysis</strong> - Deep insights from market data
                      </Text>
                    </HStack>
                    <HStack spacing={3}>
                      <Icon as={FaChartLine} color="#1DB954" boxSize={4} />
                      <Text color="gray.300" fontSize="sm">
                        <strong>Investment Opportunities</strong> - AI-identified high-potential investments
                      </Text>
                    </HStack>
                  </VStack>
                </VStack>
              </Box>

              {/* Email Form */}
              <VStack spacing={4}>
                <Text color="gray.300" textAlign="center">
                  Enter your email address to receive a secure login link:
                </Text>

                {error && (
                  <Alert status="error" borderRadius="lg">
                    <AlertIcon />
                    <AlertTitle>Error:</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                  <VStack spacing={4}>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <Icon as={FaEnvelope} color="gray.400" />
                      </InputLeftElement>
                      <Input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        bg="#121212"
                        borderColor="#2a2a2a"
                        color="white"
                        _placeholder={{ color: 'gray.400' }}
                        _hover={{ borderColor: '#1DB954' }}
                        _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
                        size="lg"
                      />
                    </InputGroup>

                    <Button
                      type="submit"
                      bg="#1DB954"
                      color="white"
                      _hover={{ bg: "#1ed760" }}
                      _active={{ bg: "#1aa34a" }}
                      isLoading={loading}
                      loadingText="Sending..."
                      leftIcon={loading ? <Spinner size="sm" /> : <FaEnvelope />}
                      size="lg"
                      w="full"
                    >
                      Send Login Link
                    </Button>
                  </VStack>
                </form>
              </VStack>

              {/* Security Note */}
              <Box
                bg="rgba(255, 255, 255, 0.05)"
                p={4}
                borderRadius="lg"
                border="1px solid"
                borderColor="whiteAlpha.200"
              >
                <HStack spacing={3}>
                  <Icon as={FaShieldAlt} color="blue.400" boxSize={5} />
                  <VStack align="start" spacing={1}>
                    <Text color="white" fontWeight="bold" fontSize="sm">
                      🔒 Secure & Private
                    </Text>
                    <Text color="gray.400" fontSize="xs">
                      We'll send you a secure login link that expires in 15 minutes.
                      No passwords required - just click the link to access.
                    </Text>
                  </VStack>
                </HStack>
              </Box>
            </VStack>
          ) : (
            /* Email Sent Confirmation */
            <VStack spacing={6} align="stretch">
              <Box textAlign="center">
                <Icon as={FaCheckCircle} color="#1DB954" boxSize={16} mb={4} />
                <Text fontSize="xl" fontWeight="bold" color="white" mb={2}>
                  Check Your Email!
                </Text>
                <Text color="gray.300">
                  We sent a secure login link to <strong>{email}</strong>
                </Text>
              </Box>

              <Alert status="info" borderRadius="lg">
                <AlertIcon />
                <Box>
                  <AlertTitle>Next Steps:</AlertTitle>
                  <AlertDescription>
                    <VStack align="start" spacing={2} mt={2}>
                      <Text fontSize="sm">1. Check your inbox for an email from Affect.fund</Text>
                      <Text fontSize="sm">2. Click the "Access AI Predictions Now" button</Text>
                      <Text fontSize="sm">3. You'll be automatically logged in</Text>
                    </VStack>
                  </AlertDescription>
                </Box>
              </Alert>

              <Box
                bg="rgba(255, 255, 255, 0.05)"
                p={4}
                borderRadius="lg"
                border="1px solid"
                borderColor="whiteAlpha.200"
              >
                <Text color="gray.400" fontSize="sm" textAlign="center">
                  <strong>Can't find the email?</strong> Check your spam folder or try requesting another link.
                </Text>
              </Box>

              <Divider borderColor="#2a2a2a" />

              <HStack spacing={3} justify="center">
                <Button
                  variant="ghost"
                  color="gray.400"
                  size="sm"
                  onClick={() => setEmailSent(false)}
                >
                  Use Different Email
                </Button>
                <Button
                  variant="outline"
                  borderColor="#2a2a2a"
                  color="gray.400"
                  size="sm"
                  onClick={() => handleSubmit({ preventDefault: () => {} })}
                  isLoading={loading}
                  leftIcon={loading ? <Spinner size="sm" /> : <FaEnvelope />}
                >
                  Resend Email
                </Button>
              </HStack>
            </VStack>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default EmailAuthModal
