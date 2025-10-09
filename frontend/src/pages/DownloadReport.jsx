import { useState } from 'react'
import {
  Box,
  Container,
  Heading,
  Text,
  Input,
  Button,
  VStack,
  FormControl,
  FormLabel,
  FormErrorMessage,
  useToast,
  Icon,
  Flex,
  Link as ChakraLink,
} from '@chakra-ui/react'
import { FiDownload, FiMail, FiCheckCircle } from 'react-icons/fi'

const DownloadReport = () => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')
  const toast = useToast()

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const validateEmail = (email) => {
    if (!email) {
      return 'Email is required'
    }
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address'
    }
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const validationError = validateEmail(email)
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    setIsLoading(true)

    try {
      // Determine API URL based on environment
      const getApiUrl = () => {
        // First, try environment variable (set at build time)
        if (import.meta.env.VITE_API_URL) {
          return import.meta.env.VITE_API_URL
        }

        // Fallback: detect production vs development by hostname
        const hostname = window.location.hostname
        if (hostname === 'affect.fund' || hostname === 'www.affect.fund') {
          return 'https://api.affect.fund/api'
        }

        // Default to localhost for local development
        return 'http://localhost:5001/api'
      }

      const apiUrl = getApiUrl()
      console.log('Using API URL:', apiUrl) // Debug log

      const response = await fetch(`${apiUrl}/submit-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit email')
      }

      setIsSubmitted(true)
      toast({
        title: 'Success!',
        description: 'Your download will begin shortly.',
        status: 'success',
        duration: 5000,
        isClosable: true,
      })

      // Trigger download
      window.open('/Top10_Growth_Stocks_Report_2025_2030.pdf', '_blank')

    } catch (err) {
      toast({
        title: 'Error',
        description: err.message || 'Something went wrong. Please try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <Container maxW="container.md" py={20}>
        <VStack spacing={8} textAlign="center">
          <Icon as={FiCheckCircle} w={20} h={20} color="spotify.500" />
          <Heading size="2xl">Thank You!</Heading>
          <Text fontSize="xl" color="gray.400">
            Your download should begin automatically. If it doesn't,{' '}
            <ChakraLink
              href="/Top10_Growth_Stocks_Report_2025_2030.pdf"
              color="spotify.500"
              textDecoration="underline"
              download
            >
              click here to download
            </ChakraLink>
            .
          </Text>
          <Button
            variant="spotify"
            size="lg"
            leftIcon={<FiDownload />}
            onClick={() => window.open('/Top10_Growth_Stocks_Report_2025_2030.pdf', '_blank')}
          >
            Download Again
          </Button>
        </VStack>
      </Container>
    )
  }

  return (
    <Container maxW="container.md" py={20}>
      <VStack spacing={8} align="stretch">
        <Box textAlign="center">
          <Icon as={FiDownload} w={16} h={16} color="spotify.500" mb={4} />
          <Heading size="2xl" mb={4}>
            Download Your Free Report
          </Heading>
          <Text fontSize="xl" color="gray.400">
            Get instant access to our Top 10 Growth Stocks Report for 2025-2030
          </Text>
        </Box>

        <Box
          bg="#1a1a1a"
          borderRadius="xl"
          p={8}
          border="1px solid"
          borderColor="#2a2a2a"
        >
          <VStack spacing={6} align="stretch">
            <Box>
              <Heading size="md" mb={2}>
                What's Inside:
              </Heading>
              <VStack align="start" spacing={2} color="gray.400">
                <Flex align="center">
                  <Box
                    w={2}
                    h={2}
                    borderRadius="full"
                    bg="spotify.500"
                    mr={3}
                  />
                  <Text>Comprehensive analysis of top growth opportunities</Text>
                </Flex>
                <Flex align="center">
                  <Box
                    w={2}
                    h={2}
                    borderRadius="full"
                    bg="spotify.500"
                    mr={3}
                  />
                  <Text>Expert predictions for 2025-2030 market trends</Text>
                </Flex>
                <Flex align="center">
                  <Box
                    w={2}
                    h={2}
                    borderRadius="full"
                    bg="spotify.500"
                    mr={3}
                  />
                  <Text>Actionable investment insights and strategies</Text>
                </Flex>
              </VStack>
            </Box>

            <Box as="form" onSubmit={handleSubmit}>
              <FormControl isInvalid={!!error} mb={6}>
                <FormLabel htmlFor="email" fontSize="lg" fontWeight="600">
                  Enter your email to download
                </FormLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setError('')
                  }}
                  size="lg"
                  bg="#0f0f0f"
                  border="1px solid"
                  borderColor="#2a2a2a"
                  _hover={{ borderColor: 'spotify.500' }}
                  _focus={{
                    borderColor: 'spotify.500',
                    boxShadow: '0 0 0 1px #1DB954',
                  }}
                />
                {error && <FormErrorMessage>{error}</FormErrorMessage>}
              </FormControl>

              <Button
                type="submit"
                variant="spotify"
                size="lg"
                width="full"
                leftIcon={<FiMail />}
                isLoading={isLoading}
                loadingText="Submitting..."
              >
                Get Free Download
              </Button>

              <Text fontSize="sm" color="gray.500" mt={4} textAlign="center">
                We respect your privacy. Your email will only be used to send you the report.
              </Text>
            </Box>
          </VStack>
        </Box>
      </VStack>
    </Container>
  )
}

export default DownloadReport
