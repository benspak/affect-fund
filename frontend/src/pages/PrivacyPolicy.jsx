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

function PrivacyPolicy() {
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
              Privacy Policy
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
                    Information We Collect
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    We collect information you provide directly to us, such as when you create an account,
                    make an investment, or contact us for support. This may include:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Personal identification information (name, email address, phone number)
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Financial information (investment amounts, account details)
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Professional information (accreditation status, investment experience)
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Communication preferences and support interactions
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    How We Use Your Information
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    We use the information we collect to:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Provide, maintain, and improve our investment services
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Process transactions and manage your investment account
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Send you important updates about your investments and our services
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Comply with legal and regulatory requirements
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Protect against fraud and ensure security
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Information Sharing and Disclosure
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    We do not sell, trade, or rent your personal information to third parties. We may share
                    your information in the following limited circumstances:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        With service providers who assist us in operating our platform
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        To comply with legal obligations or regulatory requirements
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        To protect our rights, property, or safety, or that of our users
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        With your explicit consent
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Data Security
                  </Heading>
                  <Text color={textSecondary}>
                    We implement appropriate technical and organizational measures to protect your personal
                    information against unauthorized access, alteration, disclosure, or destruction. This
                    includes encryption, secure data transmission, and regular security assessments.
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Your Rights and Choices
                  </Heading>
                  <Text color={textSecondary} mb={4}>
                    You have certain rights regarding your personal information:
                  </Text>
                  <List spacing={2}>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Access and update your personal information
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Request deletion of your personal information
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Opt out of certain communications
                      </Text>
                    </ListItem>
                    <ListItem>
                      <ListIcon as={FaCheckCircle} color="#1DB954" />
                      <Text as="span" color={textSecondary}>
                        Request data portability
                      </Text>
                    </ListItem>
                  </List>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Heading size="md" color={textPrimary} mb={4}>
                    Contact Us
                  </Heading>
                  <Text color={textSecondary}>
                    If you have any questions about this Privacy Policy or our data practices, please contact us at:
                  </Text>
                  <Text color={textSecondary} mt={2}>
                    Email: privacy@affect.fund<br />
                    Address: Affect.fund, 123 Investment Street, Financial District, NY 10004
                  </Text>
                </Box>

                <Divider borderColor={borderColor} />

                <Box>
                  <Text color={textMuted} fontSize="sm">
                    This Privacy Policy may be updated from time to time. We will notify you of any material
                    changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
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

export default PrivacyPolicy
