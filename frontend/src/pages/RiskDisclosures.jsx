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
  ListIcon,
  Badge,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription
} from '@chakra-ui/react'
import { FaCheckCircle, FaArrowLeft, FaExclamationTriangle } from 'react-icons/fa'
import { Link as RouterLink } from 'react-router-dom'

function RiskDisclosures() {
  const textPrimary = useColorModeValue('gray.800', 'white')
  const textSecondary = useColorModeValue('gray.600', 'gray.300')
  const textMuted = useColorModeValue('gray.500', 'gray.400')
  const cardBg = useColorModeValue('white', '#1a1a1a')
  const borderColor = useColorModeValue('gray.200', '#2a2a2a')

  const riskFactors = [
    {
      category: 'Market Risk',
      severity: 'Medium',
      description: 'General market volatility and economic downturns can impact fund performance',
      details: 'The fund is subject to market risk, which is the possibility that the value of the fund\'s investments will decline due to general market conditions, economic factors, or other events that affect the market as a whole.'
    },
    {
      category: 'Technology Sector Risk',
      severity: 'High',
      description: 'High concentration in technology sector exposes fund to sector-specific risks',
      details: 'The fund has significant exposure to technology companies, which may be subject to greater volatility, regulatory changes, and rapid technological obsolescence compared to other sectors.'
    },
    {
      category: 'Cryptocurrency Risk',
      severity: 'High',
      description: 'Digital assets are highly volatile and subject to regulatory uncertainty',
      details: 'Cryptocurrency investments are subject to extreme price volatility, regulatory uncertainty, technological risks, and potential loss of the entire investment.'
    },
    {
      category: 'International Risk',
      severity: 'Medium',
      description: 'Foreign investments subject to currency fluctuations and geopolitical risks',
      details: 'Investments in foreign securities are subject to currency exchange rate fluctuations, political instability, and different regulatory environments.'
    },
    {
      category: 'Liquidity Risk',
      severity: 'Low',
      description: 'Some holdings may be difficult to sell quickly without price impact',
      details: 'Certain investments may be illiquid or have limited trading volume, making it difficult to sell them quickly at fair market value.'
    },
    {
      category: 'Concentration Risk',
      severity: 'High',
      description: 'Portfolio concentration in specific sectors and companies',
      details: 'The fund\'s concentrated positions in certain sectors and individual companies may increase volatility and risk of loss.'
    },
    {
      category: 'Interest Rate Risk',
      severity: 'Medium',
      description: 'Rising interest rates may negatively impact certain holdings',
      details: 'Changes in interest rates can affect the value of fixed-income securities and may impact the overall performance of the fund.'
    },
    {
      category: 'Credit Risk',
      severity: 'Low',
      description: 'Risk of issuer default on debt obligations',
      details: 'The fund may hold corporate bonds or other debt securities that are subject to the risk of issuer default or credit downgrade.'
    }
  ]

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
              Risk Disclosures
            </Heading>
            <Text color={textMuted} fontSize="lg">
              Important risk factors for the Affect.fund Diversified Growth Fund
            </Text>
          </VStack>

          <Alert status="warning" borderRadius="xl">
            <AlertIcon />
            <Box>
              <AlertTitle>Important Notice</AlertTitle>
              <AlertDescription>
                All investments carry risk of loss. Past performance does not guarantee future results.
                Please read all risk disclosures carefully before investing.
              </AlertDescription>
            </Box>
          </Alert>

          <Card bg={cardBg} borderRadius="xl" borderColor={borderColor}>
            <CardBody p={8}>
              <VStack spacing={6} align="stretch">
                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    General Risk Warning
                  </Heading>
                  <Text color={textSecondary}>
                    The Affect.fund Diversified Growth Fund (the "Fund") is designed for sophisticated
                    investors who can bear the risk of substantial losses. All investments involve
                    risk, including the potential loss of principal. You should carefully consider
                    your investment objectives, risk tolerance, and financial situation before
                    investing in the Fund.
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={6}>
                    Detailed Risk Factors
                  </Heading>
                  <VStack spacing={6} align="stretch">
                    {riskFactors.map((risk, index) => (
                      <Box key={index}>
                        <HStack spacing={3} mb={3}>
                          <Badge
                            colorScheme={risk.severity === 'High' ? 'red' : risk.severity === 'Medium' ? 'yellow' : 'green'}
                            variant="solid"
                            px={3}
                            py={1}
                            borderRadius="full"
                          >
                            {risk.severity}
                          </Badge>
                          <Heading size="sm" color={textPrimary}>
                            {risk.category}
                          </Heading>
                        </HStack>
                        <Text color={textSecondary} mb={2} fontWeight="medium">
                          {risk.description}
                        </Text>
                        <Text color={textMuted} fontSize="sm">
                          {risk.details}
                        </Text>
                      </Box>
                    ))}
                  </VStack>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Portfolio-Specific Risks
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    The Fund's investment strategy involves specific risks related to our portfolio construction:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        <strong>AI and Technology Concentration:</strong> 35% allocation to technology and AI companies
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        <strong>Emerging Market Exposure:</strong> 5% allocation to international and emerging markets
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        <strong>Cryptocurrency Allocation:</strong> 8% allocation to digital assets and blockchain technology
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        <strong>Active Management Risk:</strong> Performance depends on investment manager decisions
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Regulatory and Compliance Risks
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    The Fund operates in a highly regulated environment and is subject to various regulatory risks:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Changes in securities laws and regulations
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Cryptocurrency and digital asset regulatory uncertainty
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Tax law changes affecting investment returns
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Compliance costs and operational requirements
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Performance and Fee Considerations
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    Important considerations regarding fund performance and fees:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        <strong>No Guarantee of Returns:</strong> Target returns are not guaranteed and may not be achieved
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        <strong>Performance Fees:</strong> 15% performance fee may reduce net returns to investors
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        <strong>High-Water Mark:</strong> Performance fees only charged on new profits above previous high
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        <strong>Expense Ratio:</strong> 0.75% annual expense ratio reduces net returns
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Investor Suitability
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    This Fund is suitable only for investors who:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Meet accredited investor requirements
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Can bear the risk of substantial losses
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Have a long-term investment horizon (5+ years)
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Understand the risks of concentrated portfolios
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Can afford to lose their entire investment
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Contact Information
                  </Heading>
                  <Text color={textSecondary}>
                    For questions about these risk disclosures or the Fund, please contact us at:
                  </Text>
                  <Text color={textSecondary} mt={2}>
                    Email: risk@affect.fund<br />
                    Phone: (555) 123-4567<br />
                    Address: Affect.fund, 123 Investment Street, Financial District, NY 10004
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Text color={textMuted} fontSize="sm">
                    This risk disclosure document is not a complete list of all risks associated with
                    investing in the Fund. Additional risks may exist that are not described herein.
                    Investors should consult with their financial advisors and carefully review all
                    fund documents before making investment decisions.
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

export default RiskDisclosures
