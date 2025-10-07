import React from 'react'
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Card,
  CardBody,
  Divider,
  Link,
  useColorModeValue,
  List,
  ListItem,
  ListIcon
} from '@chakra-ui/react'
import { FaCheckCircle, FaArrowLeft } from 'react-icons/fa'
import { Link as RouterLink } from 'react-router-dom'

function TermsOfService() {
  const textPrimary = useColorModeValue('gray.800', 'white')
  const textSecondary = useColorModeValue('gray.600', 'gray.300')
  const textMuted = useColorModeValue('gray.500', 'gray.400')
  const cardBg = useColorModeValue('white', '#1a1a1a')
  const borderColor = useColorModeValue('gray.200', '#2a2a2a')

  return (
    <Box minH="100vh" bg="#191414">
      {/* Header */}
      <Box bg="#121212" borderBottom="1px solid" borderColor="#2a2a2a" py={4}>
        <Container maxW="7xl">
          <HStack spacing={4}>
            <Link as={RouterLink} to="/" color="#1DB954" _hover={{ color: "#1ed760" }}>
              <HStack spacing={2}>
                <FaArrowLeft />
                <Text>Back to Home</Text>
              </HStack>
            </Link>
            <Heading size="lg" color="#1DB954">
              Affect.fund
            </Heading>
          </HStack>
        </Container>
      </Box>

      <Container maxW="4xl" py={12}>
        <VStack spacing={8} align="stretch">
          <VStack spacing={4} textAlign="center">
            <Heading size="2xl" color="white">
              Terms of Service
            </Heading>
            <Text color={textMuted} fontSize="lg">
              Last updated: January 1, 2025
            </Text>
          </VStack>

          <Card bg={cardBg} borderRadius="xl" borderColor={borderColor}>
            <CardBody p={8}>
              <VStack spacing={6} align="stretch">
                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Acceptance of Terms
                  </Heading>
                  <Text color={textSecondary}>
                    By accessing and using Affect.fund's investment platform and services, you accept and agree
                    to be bound by the terms and provision of this agreement. If you do not agree to abide by
                    the above, please do not use this service.
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Investment Services
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    Affect.fund provides investment advisory services including:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Diversified growth fund management
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Portfolio construction and rebalancing
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Investment research and analysis
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Performance reporting and client communication
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Eligibility Requirements
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    To use our investment services, you must:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Be at least 18 years of age
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Meet accredited investor requirements as defined by the SEC
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Have a minimum investment of $10,000
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Provide accurate and complete information
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Investment Risks
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    All investments carry risk, including the potential loss of principal. Our fund may be
                    subject to various risks including:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Market volatility and economic downturns
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Technology sector concentration risk
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Cryptocurrency and digital asset volatility
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        International and emerging market risks
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Liquidity and regulatory risks
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Fees and Expenses
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    Our fee structure includes:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Management fee: 0.65% annually
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Performance fee: 15% of profits above high-water mark
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Total expense ratio: 0.75% annually
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Minimum investment: $10,000
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Client Responsibilities
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    As a client, you agree to:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Provide accurate and complete information
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Notify us of any material changes to your financial situation
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Review all investment documents and reports
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Comply with all applicable laws and regulations
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Limitation of Liability
                  </Heading>
                  <Text color={textSecondary}>
                    Affect.fund shall not be liable for any indirect, incidental, special, consequential, or
                    punitive damages, including without limitation, loss of profits, data, use, goodwill,
                    or other intangible losses, resulting from your use of our services or investments.
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Termination
                  </Heading>
                  <Text color={textSecondary}>
                    Either party may terminate this agreement with 30 days written notice. Upon termination,
                    we will process any redemption requests in accordance with the fund's redemption policy
                    and applicable regulations.
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Governing Law
                  </Heading>
                  <Text color={textSecondary}>
                    These terms shall be governed by and construed in accordance with the laws of the State
                    of New York, without regard to its conflict of law provisions.
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Contact Information
                  </Heading>
                  <Text color={textSecondary}>
                    For questions about these Terms of Service, please contact us at:
                  </Text>
                  <Text color={textSecondary} mt={2}>
                    Email: legal@affect.fund<br />
                    Address: Affect.fund, 123 Investment Street, Financial District, NY 10004
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Text color={textMuted} fontSize="sm">
                    We reserve the right to modify these terms at any time. Changes will be effective
                    immediately upon posting. Your continued use of our services constitutes acceptance
                    of any modifications.
                  </Text>
                </Box>
              </VStack>
            </CardBody>
          </Card>
        </VStack>
      </Container>
    </Box>
  )
}

export default TermsOfService
