import React, { useState, useEffect } from 'react'
import apiService from '../services/api'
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
  CardHeader,
  Badge,
  Divider,
  Icon,
  SimpleGrid,
  Flex,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Tooltip,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  IconButton
} from '@chakra-ui/react'
import {
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
  FaSearch,
  FaFilter,
  FaDollarSign,
  FaClock,
  FaGlobe,
  FaDownload,
  FaRobot,
  FaCogs,
  FaBitcoin,
  FaHeartbeat,
  FaBolt,
  FaShieldAlt,
  FaShoppingCart,
  FaIndustry,
  FaWater,
  FaTrophy,
  FaBuilding,
  FaRocket,
  FaBars,
  FaCrown
} from 'react-icons/fa'
import { Link as RouterLink } from 'react-router-dom'

// Category mapping for all assets
const getCategoryInfo = (symbol) => {
  const categoryMap = {
    // Core Equity Foundation
    'VTI': { name: 'Core Equity', icon: FaBuilding, color: 'blue.400' },
    'VOO': { name: 'Core Equity', icon: FaBuilding, color: 'blue.400' },
    'IVV': { name: 'Core Equity', icon: FaBuilding, color: 'blue.400' },
    'SCHD': { name: 'Core Equity', icon: FaBuilding, color: 'blue.400' },
    'USMV': { name: 'Core Equity', icon: FaBuilding, color: 'blue.400' },

    // Technology & AI
    'AAPL': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'MSFT': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'GOOGL': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'GOOG': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'META': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'AMZN': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'NVDA': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'AMD': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'INTC': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'ORCL': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'CRM': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'SNOW': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'NOW': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'DDOG': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'NET': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'MDB': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'PLTR': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'SHOP': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'DBX': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'OKTA': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'ZM': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'ADBE': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'INFY': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'SE': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'SPOT': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'TWLO': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'WDAY': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'HUBS': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'UPWK': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'FVRR': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'MNDY': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'TEAM': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'DOCU': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'BOX': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'EPAM': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'PATH': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'APP': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'U': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'PINS': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },
    'MTCH': { name: 'Tech & AI', icon: FaRobot, color: '#1DB954' },

    // Semiconductors
    'TSM': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'ASML': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'AVGO': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'QCOM': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'ON': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'MPWR': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'AMAT': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'MU': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'SOXX': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'SMH': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'XSD': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'TXN': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'SWKS': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'UMC': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'HIMX': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'AXTI': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'SLAB': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'QUIK': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },
    'NVT': { name: 'Semiconductors', icon: FaCogs, color: 'blue.400' },

    // Crypto & Blockchain
    'IBIT': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'FBTC': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'BITB': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'BTCO': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'EZBC': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'ARKB': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'HODL': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'BRRR': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'BITO': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'GBTC': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'ETHE': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'ETHA': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'EETH': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'COIN': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'IBAT': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },
    'ARKF': { name: 'Crypto & Blockchain', icon: FaBitcoin, color: 'orange.400' },

    // Healthcare & Biotech
    'LLY': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'NVO': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'JNJ': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'PFE': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'AMGN': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'GILD': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'VRTX': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'MDT': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'ZBH': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'EW': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'VEEV': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'XLV': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'CRSP': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'UNH': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'CVS': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'WBA': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'CNC': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'TDOC': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'MRNA': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'RHHBF': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },
    'GSK': { name: 'Healthcare', icon: FaHeartbeat, color: 'purple.400' },

    // Financials & Banking
    'JPM': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'BAC': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'WFC': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'C': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'GS': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'V': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'MA': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'PYPL': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'FI': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'FOUR': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'AXP': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'SOFI': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'SQ': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'XYZ': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'XLF': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'CBOE': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'COF': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'JKHY': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'PGY': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'BX': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'BLK': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'TREE': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },
    'ZIP': { name: 'Financials', icon: FaDollarSign, color: 'green.400' },

    // Energy & Nuclear
    'XOM': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'CVX': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'SHEL': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'BP': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'CCJ': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'UEC': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'DNN': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'URG': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'URA': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'URNM': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'NEE': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'ENPH': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'FCEL': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },
    'DVN': { name: 'Energy & Nuclear', icon: FaShieldAlt, color: 'yellow.400' },

    // Water Resources
    'XYL': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'AWK': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'AWR': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'WTRG': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'CWT': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'MSEX': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'PCYO': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'PHO': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'FIW': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'CGW': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'TBLU': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'CDZI': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'GWRS': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },
    'ARTNA': { name: 'Water Resources', icon: FaWater, color: 'cyan.400' },

    // Consumer & Retail
    'WMT': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'COST': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'TGT': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'LOW': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'HD': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'DG': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'DLTR': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'ROST': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'PG': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'KO': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'PEP': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'GIS': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'CPB': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'KHC': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'SJM': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'TSN': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'BUD': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'DEO': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'STZ': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'ABEV': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'MCD': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'YUM': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'ACI': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'KR': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'CL': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'CLX': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'COTY': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'UL': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'NSRGY': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'PM': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'BTI': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },
    'IMBBY': { name: 'Consumer & Retail', icon: FaShoppingCart, color: 'pink.400' },

    // Industrials & Infrastructure
    'XLI': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'BA': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'LMT': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'GD': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'RTX': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'UPS': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'ODFL': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'EQIX': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'DLR': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'PAVE': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'WM': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'ROK': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'TRMB': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'BIPC': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'DUK': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'XLU': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'WMB': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },
    'PNR': { name: 'Industrials', icon: FaIndustry, color: 'gray.400' },

    // Innovation & Growth
    'ARKK': { name: 'Innovation', icon: FaRocket, color: 'red.400' },
    'ARKG': { name: 'Innovation', icon: FaRocket, color: 'red.400' },
    'ARKX': { name: 'Innovation', icon: FaRocket, color: 'red.400' },
    'ARKW': { name: 'Innovation', icon: FaRocket, color: 'red.400' },
    'ARKQ': { name: 'Innovation', icon: FaRocket, color: 'red.400' },
    'QBTS': { name: 'Innovation', icon: FaRocket, color: 'red.400' },
    'PRNT': { name: 'Innovation', icon: FaRocket, color: 'red.400' },

    // Metals & Materials
    'GLD': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'IAU': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'BHP': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'RIO': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'VALE': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'FCX': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'AA': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'SBSW': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'MP': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'AVLNF': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'ALB': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'SQM': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'LIT': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'NEXA': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'TROX': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'MTRN': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'BG': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
    'GLNCY': { name: 'Metals & Materials', icon: FaTrophy, color: 'yellow.500' },
  }

  return categoryMap[symbol] || { name: 'Other', icon: FaBuilding, color: 'gray.400' }
}

function PulsePage() {
  const { isOpen: isMobileMenuOpen, onOpen: onMobileMenuOpen, onClose: onMobileMenuClose } = useDisclosure()
  const [currentAssets, setCurrentAssets] = useState([])
  const [inceptionAssets, setInceptionAssets] = useState([])
  const [filteredAssets, setFilteredAssets] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('performance-desc')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [marketPerformance, setMarketPerformance] = useState(null)
  const [topPerformers, setTopPerformers] = useState([])

  useEffect(() => {
    // Load both current and inception prices with error handling
    Promise.all([
      apiService.getCurrentAssetPrices(),
      apiService.getAssetPricesAtStart(),
      apiService.getTopPerformers()
    ])
      .then(([current, inception, topPerformersData]) => {
        setCurrentAssets(current)
        setInceptionAssets(inception)
        setTopPerformers(topPerformersData)

        // Calculate individual asset performance
        const assetsWithPerformance = calculateAssetPerformance(current, inception)
        setFilteredAssets(assetsWithPerformance)

        // Calculate overall market performance
        calculateMarketPerformance(current, inception)
      })
      .catch(error => {
        console.error('Error loading assets:', error)
        // Set empty arrays to prevent UI crashes
        setCurrentAssets([])
        setInceptionAssets([])
        setFilteredAssets([])
        setMarketPerformance(null)
        setTopPerformers([])
      })
  }, [])

  useEffect(() => {
    // Filter and sort assets
    let filtered = calculateAssetPerformance(currentAssets, inceptionAssets)

    // Apply search filter
    filtered = filtered.filter(asset =>
      asset.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.notes.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Apply category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(asset => {
        const categoryInfo = getCategoryInfo(asset.symbol)
        return categoryInfo.name === categoryFilter
      })
    }

    // Sort assets
    filtered = sortAssets(filtered, sortBy)
    setFilteredAssets(filtered)
  }, [searchTerm, sortBy, categoryFilter, currentAssets, inceptionAssets])

  const calculateAssetPerformance = (current, inception) => {
    return current.map(currentAsset => {
      const inceptionAsset = inception.find(a => a.symbol === currentAsset.symbol)

      if (currentAsset.priceDetails && inceptionAsset && inceptionAsset.priceDetails) {
        const inceptionPrice = inceptionAsset.priceDetails.currentPrice
        const currentPrice = currentAsset.priceDetails.currentPrice
        const totalChange = currentPrice - inceptionPrice
        const totalChangePercent = ((currentPrice - inceptionPrice) / inceptionPrice) * 100

        return {
          ...currentAsset,
          inceptionPrice,
          totalChange,
          totalChangePercent,
          inceptionDate: inceptionAsset.priceDetails.lastUpdated
        }
      }

      return {
        ...currentAsset,
        inceptionPrice: null,
        totalChange: null,
        totalChangePercent: null,
        inceptionDate: null
      }
    })
  }

  const calculateMarketPerformance = (current, inception) => {
    // Filter assets that have both inception and current prices
    const validAssets = current.filter(currentAsset => {
      const inceptionAsset = inception.find(a => a.symbol === currentAsset.symbol)
      return currentAsset.priceDetails && inceptionAsset && inceptionAsset.priceDetails
    })

    if (validAssets.length === 0) {
      setMarketPerformance(null)
      return
    }

    // Calculate aggregate market metrics
    let totalInceptionValue = 0
    let totalCurrentValue = 0
    let totalMarketCap = 0
    const performances = []

    validAssets.forEach(currentAsset => {
      const inceptionAsset = inception.find(a => a.symbol === currentAsset.symbol)
      const inceptionPrice = inceptionAsset.priceDetails.currentPrice
      const currentPrice = currentAsset.priceDetails.currentPrice
      const changePercent = ((currentPrice - inceptionPrice) / inceptionPrice) * 100

      totalInceptionValue += inceptionPrice
      totalCurrentValue += currentPrice
      performances.push(changePercent)
    })

    // Calculate market-wide statistics
    const overallChange = totalCurrentValue - totalInceptionValue
    const overallChangePercent = ((totalCurrentValue - totalInceptionValue) / totalInceptionValue) * 100

    // Calculate median performance for market health indicator
    const sortedPerformances = [...performances].sort((a, b) => a - b)
    const medianPerformance = sortedPerformances[Math.floor(sortedPerformances.length / 2)]

    // Calculate average performance
    const averagePerformance = performances.reduce((sum, perf) => sum + perf, 0) / performances.length

    // Get the inception date from the first asset
    const firstInceptionDate = inception.find(a => a.priceDetails)?.priceDetails?.lastUpdated
    const lastUpdateDate = current.find(a => a.priceDetails)?.priceDetails?.lastUpdated

    // Count gainers and losers
    const gainers = validAssets.filter(a => {
      const inceptionAsset = inception.find(i => i.symbol === a.symbol)
      return a.priceDetails.currentPrice > inceptionAsset.priceDetails.currentPrice
    }).length

    const losers = validAssets.filter(a => {
      const inceptionAsset = inception.find(i => i.symbol === a.symbol)
      return a.priceDetails.currentPrice < inceptionAsset.priceDetails.currentPrice
    }).length

    // Calculate strongest and weakest performers
    const assetsWithPerf = validAssets.map(asset => {
      const inceptionAsset = inception.find(i => i.symbol === asset.symbol)
      const changePercent = ((asset.priceDetails.currentPrice - inceptionAsset.priceDetails.currentPrice) / inceptionAsset.priceDetails.currentPrice) * 100
      return { symbol: asset.symbol, company: asset.company, performance: changePercent }
    })

    const strongestPerformer = assetsWithPerf.reduce((max, asset) => asset.performance > max.performance ? asset : max)
    const weakestPerformer = assetsWithPerf.reduce((min, asset) => asset.performance < min.performance ? asset : min)

    setMarketPerformance({
      totalAssets: validAssets.length,
      inceptionValue: totalInceptionValue,
      currentValue: totalCurrentValue,
      overallChange,
      overallChangePercent,
      medianPerformance,
      averagePerformance,
      inceptionDate: firstInceptionDate,
      lastUpdated: lastUpdateDate,
      gainers,
      losers,
      winRate: (gainers / validAssets.length) * 100,
      strongestPerformer,
      weakestPerformer
    })
  }

  const sortAssets = (assetsArray, sortMethod) => {
    const sorted = [...assetsArray]

    switch(sortMethod) {
      case 'performance-desc':
        return sorted.sort((a, b) => (b.totalChangePercent || 0) - (a.totalChangePercent || 0))
      case 'performance-asc':
        return sorted.sort((a, b) => (a.totalChangePercent || 0) - (b.totalChangePercent || 0))
      case 'price-desc':
        return sorted.sort((a, b) => (b.priceDetails?.currentPrice || 0) - (a.priceDetails?.currentPrice || 0))
      case 'price-asc':
        return sorted.sort((a, b) => (a.priceDetails?.currentPrice || 0) - (b.priceDetails?.currentPrice || 0))
      case 'symbol-asc':
        return sorted.sort((a, b) => a.symbol.localeCompare(b.symbol))
      case 'company-asc':
        return sorted.sort((a, b) => a.company.localeCompare(b.company))
      default:
        return sorted
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleDownloadJSON = () => {
    // Create a blob from the current assets data
    const dataStr = JSON.stringify(currentAssets, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })

    // Create download link
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `current_asset_prices_${new Date().toISOString().split('T')[0]}.json`

    // Trigger download
    document.body.appendChild(link)
    link.click()

    // Cleanup
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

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
                bg="#1DB954"
                color="white"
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
                bg="#1DB954"
                color="white"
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
      <Box bg="linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)" borderBottom="2px solid" borderColor="blue.700">
        <Container maxW="7xl" py={3}>
          <HStack spacing={3} justify="center" flexWrap="wrap">
            <Badge bg="white" color="blue.600" px={3} py={1} borderRadius="full" fontWeight="bold" fontSize="xs">
              MARKET NEWS
            </Badge>
            <Text color="white" fontSize={{ base: 'sm', md: 'md' }} fontWeight="medium" textAlign="center">

            </Text>
          </HStack>
        </Container>
      </Box>

      {/* Hero Section */}
      <Container maxW="7xl" py={12}>
        <VStack spacing={6} textAlign="center">
          <VStack spacing={4}>
            <Heading
              as="h1"
              size="3xl"
              bgGradient="linear(to-r, #1DB954, #1ed760)"
              bgClip="text"
              fontWeight="bold"
            >
              Market Pulse
            </Heading>
            <Text fontSize="xl" color="gray.300" maxW="3xl">
              Real-time market performance across {marketPerformance?.totalAssets || currentAssets.length} tracked assets
            </Text>
          </VStack>
        </VStack>
      </Container>

      {/* Market Performance - Primary Focus */}
      <Container maxW="7xl" pb={8}>
        {marketPerformance && (
          <Card
            bg="linear-gradient(135deg, #1a1a1a 0%, #0d4d2b 100%)"
            borderRadius="2xl"
            border="2px solid"
            borderColor="#1DB954"
            boxShadow="0 8px 32px rgba(29, 185, 84, 0.3)"
          >
            <CardBody p={8}>
              <VStack spacing={6} align="stretch">
                {/* Main Performance Metric */}
                <VStack spacing={2} textAlign="center">
                  <HStack justify="center" spacing={2} mb={1}>
                    <Icon as={FaGlobe} color="#1DB954" boxSize={6} />
                    <Text fontSize="lg" color="gray.300" fontWeight="bold">
                      Overall Market Growth Since Inception
                    </Text>
                  </HStack>
                  <HStack justify="center" spacing={4}>
                    <Stat textAlign="center">
                      <StatNumber
                        fontSize="6xl"
                        color={marketPerformance.overallChangePercent >= 0 ? 'green.400' : 'red.400'}
                        fontWeight="bold"
                      >
                        {marketPerformance.overallChangePercent >= 0 ? '+' : ''}
                        {marketPerformance.overallChangePercent.toFixed(2)}%
                      </StatNumber>
                    </Stat>
                  </HStack>
                  <HStack spacing={2} justify="center">
                    <Icon
                      as={marketPerformance.overallChangePercent >= 0 ? FaArrowUp : FaArrowDown}
                      color={marketPerformance.overallChangePercent >= 0 ? 'green.400' : 'red.400'}
                      boxSize={5}
                    />
                    <Text
                      fontSize="2xl"
                      color={marketPerformance.overallChangePercent >= 0 ? 'green.400' : 'red.400'}
                      fontWeight="semibold"
                    >
                      Aggregate Growth: {marketPerformance.overallChangePercent >= 0 ? '+' : ''}
                      {formatCurrency(marketPerformance.overallChange)}
                    </Text>
                  </HStack>
                </VStack>

                <Divider borderColor="whiteAlpha.300" />

                {/* Market Health Indicators */}
                <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6}>
                  <Stat textAlign="center">
                    <StatLabel color="gray.400" fontSize="sm">Average Performance</StatLabel>
                    <StatNumber
                      color={marketPerformance.averagePerformance >= 0 ? 'green.400' : 'red.400'}
                      fontSize="2xl"
                    >
                      {marketPerformance.averagePerformance >= 0 ? '+' : ''}
                      {marketPerformance.averagePerformance.toFixed(2)}%
                    </StatNumber>
                    <StatHelpText color="gray.500" fontSize="xs">
                      Mean across {marketPerformance.totalAssets} assets
                    </StatHelpText>
                  </Stat>

                  <Stat textAlign="center">
                    <StatLabel color="gray.400" fontSize="sm">Median Performance</StatLabel>
                    <StatNumber
                      color={marketPerformance.medianPerformance >= 0 ? 'green.400' : 'red.400'}
                      fontSize="2xl"
                    >
                      {marketPerformance.medianPerformance >= 0 ? '+' : ''}
                      {marketPerformance.medianPerformance.toFixed(2)}%
                    </StatNumber>
                    <StatHelpText color="gray.500" fontSize="xs">
                      Market midpoint
                    </StatHelpText>
                  </Stat>

                  <Stat textAlign="center">
                    <StatLabel color="gray.400" fontSize="sm">Market Breadth</StatLabel>
                    <StatNumber color="#1DB954" fontSize="2xl">
                      {marketPerformance.winRate.toFixed(1)}%
                    </StatNumber>
                    <StatHelpText color="gray.500" fontSize="xs">
                      {marketPerformance.gainers} gainers / {marketPerformance.losers} losers
                    </StatHelpText>
                  </Stat>

                  <Stat textAlign="center">
                    <StatLabel color="gray.400" fontSize="sm">Total Assets</StatLabel>
                    <StatNumber color="white" fontSize="2xl">{marketPerformance.totalAssets}</StatNumber>
                    <StatHelpText color="gray.500" fontSize="xs">
                      Tracked companies
                    </StatHelpText>
                  </Stat>
                </SimpleGrid>

                <Divider borderColor="whiteAlpha.300" />

                {/* Top and Bottom Performers */}
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                  <Box
                    bg="rgba(72, 187, 120, 0.1)"
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor="green.700"
                  >
                    <HStack spacing={2} mb={2}>
                      <Icon as={FaArrowUp} color="green.400" boxSize={5} />
                      <Text fontSize="sm" color="gray.300" fontWeight="bold">
                        Top Performer
                      </Text>
                    </HStack>
                    <Text fontSize="lg" color="white" fontWeight="semibold" noOfLines={1}>
                      {marketPerformance.strongestPerformer.symbol}
                    </Text>
                    <Text fontSize="sm" color="gray.400" mb={2} noOfLines={1}>
                      {marketPerformance.strongestPerformer.company}
                    </Text>
                    <Text fontSize="2xl" color="green.400" fontWeight="bold">
                      +{marketPerformance.strongestPerformer.performance.toFixed(2)}%
                    </Text>
                  </Box>

                  <Box
                    bg="rgba(245, 101, 101, 0.1)"
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor="red.700"
                  >
                    <HStack spacing={2} mb={2}>
                      <Icon as={FaArrowDown} color="red.400" boxSize={5} />
                      <Text fontSize="sm" color="gray.300" fontWeight="bold">
                        Bottom Performer
                      </Text>
                    </HStack>
                    <Text fontSize="lg" color="white" fontWeight="semibold" noOfLines={1}>
                      {marketPerformance.weakestPerformer.symbol}
                    </Text>
                    <Text fontSize="sm" color="gray.400" mb={2} noOfLines={1}>
                      {marketPerformance.weakestPerformer.company}
                    </Text>
                    <Text fontSize="2xl" color="red.400" fontWeight="bold">
                      {marketPerformance.weakestPerformer.performance.toFixed(2)}%
                    </Text>
                  </Box>
                </SimpleGrid>

                <Divider borderColor="whiteAlpha.300" />

                {/* Dates */}
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                  <HStack justify="center" spacing={2}>
                    <Icon as={FaClock} color="gray.500" boxSize={4} />
                    <Text fontSize="sm" color="gray.400">
                      Inception: {formatDate(marketPerformance.inceptionDate)}
                    </Text>
                  </HStack>
                  <HStack justify="center" spacing={2}>
                    <Icon as={FaClock} color="gray.500" boxSize={4} />
                    <Text fontSize="sm" color="gray.400">
                      Last Updated: {formatDate(marketPerformance.lastUpdated)}
                    </Text>
                  </HStack>
                </SimpleGrid>
              </VStack>
            </CardBody>
          </Card>
        )}
      </Container>

      {/* Top Performers Section */}
      {topPerformers.length > 0 && (
        <>
          <Container maxW="7xl" pb={8}>
            <VStack spacing={6} align="stretch">
              <VStack spacing={2} textAlign="center">
                <Heading
                  as="h2"
                  size="2xl"
                  bgGradient="linear(to-r, #1DB954, #1ed760)"
                  bgClip="text"
                  fontWeight="bold"
                >
                  🏆 Top Performers
                </Heading>
                <Text fontSize="lg" color="gray.300" maxW="3xl">
                  Best performing stocks from both asset and portfolio datasets
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                {topPerformers.slice(0, 12).map((performer, index) => (
                  <Card
                    key={index}
                    bg="linear-gradient(135deg, #1a1a1a 0%, #0d4d2b 100%)"
                    borderRadius="xl"
                    border="2px solid"
                    borderColor="#1DB954"
                    _hover={{
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 32px rgba(29, 185, 84, 0.3)'
                    }}
                    transition="all 0.3s"
                  >
                    <CardBody p={6}>
                      <VStack spacing={4} align="stretch">
                        <Flex justify="space-between" align="start">
                          <VStack align="start" spacing={1} flex="1">
                            <HStack spacing={2}>
                              <Text fontSize="2xl" fontWeight="bold" color="white">
                                #{index + 1}
                              </Text>
                              <Heading size="md" color="white" noOfLines={1}>
                                {performer.symbol}
                              </Heading>
                            </HStack>
                            <Text fontSize="sm" color="gray.400" noOfLines={1}>
                              {performer.company}
                            </Text>
                          </VStack>
                          <Badge
                            bg={performer.source === 'both' ? '#1DB954' : performer.source === 'asset' ? '#3B82F6' : '#8B5CF6'}
                            color="white"
                            px={3}
                            py={1}
                            borderRadius="full"
                            fontSize="xs"
                            fontWeight="bold"
                          >
                            {performer.source === 'both' ? '🔗' : performer.source === 'asset' ? '🏢' : '💼'}
                          </Badge>
                        </Flex>

                        <Box
                          bg="rgba(72, 187, 120, 0.1)"
                          p={4}
                          borderRadius="lg"
                          border="1px solid"
                          borderColor="green.700"
                        >
                          <VStack spacing={2}>
                            <HStack spacing={2}>
                              <Icon as={FaArrowUp} color="green.400" boxSize={5} />
                              <Text fontSize="sm" color="gray.300" fontWeight="bold">
                                Performance
                              </Text>
                            </HStack>
                            <Text fontSize="3xl" color="green.400" fontWeight="bold">
                              +{performer.percentChange.toFixed(2)}%
                            </Text>
                            <HStack spacing={4} fontSize="sm" color="gray.400">
                              <Text>Start: {formatCurrency(performer.startPrice)}</Text>
                              <Text>Current: {formatCurrency(performer.currentPrice)}</Text>
                            </HStack>
                            <Text fontSize="xl" color="green.400" fontWeight="semibold">
                              {formatCurrency(performer.priceChange)}
                            </Text>
                          </VStack>
                        </Box>

                        <Box>
                          <HStack spacing={2} mb={2}>
                            <Icon as={FaChartLine} color="#1DB954" boxSize={3} />
                            <Text fontSize="xs" color="gray.500" fontWeight="medium">Investment Thesis</Text>
                          </HStack>
                          <Text fontSize="xs" color="gray.400" noOfLines={3}>
                            {performer.notes}
                          </Text>
                        </Box>

                        <HStack spacing={2} pt={2}>
                          <Icon as={FaClock} color="gray.500" boxSize={3} />
                          <Text fontSize="xs" color="gray.500">
                            {formatDate(performer.currentDate)}
                          </Text>
                        </HStack>
                      </VStack>
                    </CardBody>
                  </Card>
                ))}
              </SimpleGrid>

              {topPerformers.length > 12 && (
                <Text color="gray.400" fontSize="sm" textAlign="center" mt={4}>
                  Showing top 12 of {topPerformers.length} performers
                </Text>
              )}
            </VStack>
          </Container>

          <Divider borderColor="#2a2a2a" />
        </>
      )}

      <Divider borderColor="#2a2a2a" />

      {/* Filters and Search */}
      <Container maxW="7xl" py={8}>
        <VStack spacing={4} align="stretch">
          <HStack spacing={4} flexWrap="wrap">
            <InputGroup maxW="400px">
              <InputLeftElement pointerEvents="none">
                <Icon as={FaSearch} color="gray.400" />
              </InputLeftElement>
              <Input
                placeholder="Search by company, symbol, or notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                bg="#1a1a1a"
                borderColor="#2a2a2a"
                color="white"
                _placeholder={{ color: 'gray.400' }}
                _hover={{ borderColor: '#1DB954' }}
                _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
              />
            </InputGroup>

            <Select
              maxW="250px"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              bg="#1a1a1a"
              borderColor="#2a2a2a"
              color="white"
              _hover={{ borderColor: '#1DB954' }}
              _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
            >
              <option value="all">All Categories</option>
              <option value="Tech & AI">Tech & AI</option>
              <option value="Semiconductors">Semiconductors</option>
              <option value="Crypto & Blockchain">Crypto & Blockchain</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Financials">Financials</option>
              <option value="Energy & Nuclear">Energy & Nuclear</option>
              <option value="Water Resources">Water Resources</option>
              <option value="Consumer & Retail">Consumer & Retail</option>
              <option value="Industrials">Industrials</option>
              <option value="Innovation">Innovation</option>
              <option value="Metals & Materials">Metals & Materials</option>
              <option value="Core Equity">Core Equity</option>
              <option value="Other">Other</option>
            </Select>

            <Select
              maxW="250px"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              bg="#1a1a1a"
              borderColor="#2a2a2a"
              color="white"
              icon={<FaFilter />}
              _hover={{ borderColor: '#1DB954' }}
              _focus={{ borderColor: '#1DB954', boxShadow: '0 0 0 1px #1DB954' }}
            >
              <option value="performance-desc">Best Performance</option>
              <option value="performance-asc">Worst Performance</option>
              <option value="price-desc">Highest Price</option>
              <option value="price-asc">Lowest Price</option>
              <option value="symbol-asc">Symbol (A-Z)</option>
              <option value="company-asc">Company (A-Z)</option>
            </Select>

            <Button
              leftIcon={<FaDownload />}
              onClick={handleDownloadJSON}
              bg="#1DB954"
              color="white"
              size="md"
              _hover={{ bg: "#1ed760" }}
              _active={{ bg: "#1aa34a" }}
              isDisabled={currentAssets.length === 0}
            >
              Download Data
            </Button>

            <Text color="gray.400" fontSize="sm" ml="auto">
              Showing {filteredAssets.length} of {currentAssets.length} assets
            </Text>
          </HStack>
        </VStack>
      </Container>

      {/* Assets Grid */}
      <Container maxW="7xl" pb={20}>
        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)"
          }}
          gap={6}
        >
          {filteredAssets.map((asset, index) => (
            <Card
              key={index}
              bg="#1a1a1a"
              borderRadius="xl"
              border="1px solid"
              borderColor={
                asset.totalChangePercent > 0 ? 'green.700' :
                asset.totalChangePercent < 0 ? 'red.700' :
                '#2a2a2a'
              }
              _hover={{
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 24px rgba(29, 185, 84, 0.2)',
                borderColor: '#1DB954'
              }}
              transition="all 0.3s"
            >
              <CardHeader>
                <VStack align="stretch" spacing={3}>
                  <Flex justify="space-between" align="start">
                    <VStack align="start" spacing={1} flex="1">
                      <Tooltip label={asset.company} placement="top">
                        <Heading size="md" color="white" noOfLines={1}>
                          {asset.symbol}
                        </Heading>
                      </Tooltip>
                      <Text fontSize="sm" color="gray.400" noOfLines={1}>
                        {asset.company}
                      </Text>
                    </VStack>
                    {asset.totalChangePercent !== null && (
                      <Badge
                        colorScheme={asset.totalChangePercent >= 0 ? 'green' : 'red'}
                        variant="solid"
                        px={3}
                        py={1}
                        borderRadius="full"
                        fontSize="sm"
                      >
                        {asset.totalChangePercent >= 0 ? '+' : ''}
                        {asset.totalChangePercent.toFixed(2)}%
                      </Badge>
                    )}
                  </Flex>
                  {/* Category Badge */}
                  <HStack spacing={2}>
                    <Icon
                      as={getCategoryInfo(asset.symbol).icon}
                      boxSize={4}
                      color={getCategoryInfo(asset.symbol).color}
                    />
                    <Badge
                      bg="rgba(29, 185, 84, 0.1)"
                      color={getCategoryInfo(asset.symbol).color}
                      px={2}
                      py={1}
                      borderRadius="md"
                      fontSize="xs"
                      fontWeight="medium"
                      border="1px solid"
                      borderColor={getCategoryInfo(asset.symbol).color}
                    >
                      {getCategoryInfo(asset.symbol).name}
                    </Badge>
                  </HStack>
                </VStack>
              </CardHeader>
              <CardBody pt={2}>
                <VStack spacing={4} align="stretch">
                  {/* Performance Since Inception */}
                  {asset.totalChangePercent !== null && (
                    <Box
                      bg={asset.totalChangePercent >= 0 ? 'rgba(72, 187, 120, 0.1)' : 'rgba(245, 101, 101, 0.1)'}
                      p={3}
                      borderRadius="md"
                    >
                      <Text fontSize="xs" color="gray.400" mb={1}>Performance Since Inception</Text>
                      <HStack justify="space-between">
                        <HStack spacing={1}>
                          <Icon
                            as={asset.totalChangePercent >= 0 ? FaArrowUp : FaArrowDown}
                            color={asset.totalChangePercent >= 0 ? 'green.400' : 'red.400'}
                            boxSize={4}
                          />
                          <Text
                            fontSize="xl"
                            fontWeight="bold"
                            color={asset.totalChangePercent >= 0 ? 'green.400' : 'red.400'}
                          >
                            {formatCurrency(asset.totalChange)}
                          </Text>
                        </HStack>
                      </HStack>
                    </Box>
                  )}

                  {/* Current Price */}
                  {asset.priceDetails && (
                    <Box>
                      <Flex justify="space-between" align="center" mb={2}>
                        <HStack spacing={2}>
                          <Icon as={FaDollarSign} color="#1DB954" boxSize={4} />
                          <Text fontSize="sm" color="gray.400">Current Price</Text>
                        </HStack>
                        <Text fontSize="2xl" fontWeight="bold" color="white">
                          {formatCurrency(asset.priceDetails.currentPrice)}
                        </Text>
                      </Flex>
                      {asset.inceptionPrice && (
                        <Flex justify="space-between" fontSize="sm" color="gray.500">
                          <Text>Inception Price:</Text>
                          <Text>{formatCurrency(asset.inceptionPrice)}</Text>
                        </Flex>
                      )}
                    </Box>
                  )}

                  <Divider borderColor="#2a2a2a" />

                  {/* Price Range */}
                  {asset.priceDetails && (
                    <SimpleGrid columns={2} spacing={3}>
                      <Box>
                        <Text fontSize="xs" color="gray.500" mb={1}>High</Text>
                        <Text fontSize="sm" fontWeight="medium" color="green.400">
                          {formatCurrency(asset.priceDetails.highPrice)}
                        </Text>
                      </Box>
                      <Box>
                        <Text fontSize="xs" color="gray.500" mb={1}>Low</Text>
                        <Text fontSize="sm" fontWeight="medium" color="red.400">
                          {formatCurrency(asset.priceDetails.lowPrice)}
                        </Text>
                      </Box>
                      <Box>
                        <Text fontSize="xs" color="gray.500" mb={1}>Open</Text>
                        <Text fontSize="sm" color="gray.300">
                          {formatCurrency(asset.priceDetails.openPrice)}
                        </Text>
                      </Box>
                      <Box>
                        <Text fontSize="xs" color="gray.500" mb={1}>Prev Close</Text>
                        <Text fontSize="sm" color="gray.300">
                          {formatCurrency(asset.priceDetails.previousClose)}
                        </Text>
                      </Box>
                    </SimpleGrid>
                  )}

                  <Divider borderColor="#2a2a2a" />

                  {/* Investment Notes */}
                  <Box>
                    <HStack spacing={2} mb={2}>
                      <Icon as={FaChartLine} color="#1DB954" boxSize={3} />
                      <Text fontSize="xs" color="gray.500" fontWeight="medium">Investment Thesis</Text>
                    </HStack>
                    <Text fontSize="xs" color="gray.400" noOfLines={2}>
                      {asset.notes}
                    </Text>
                  </Box>

                  {/* Last Updated */}
                  {asset.priceDetails && (
                    <HStack spacing={2} pt={2}>
                      <Icon as={FaClock} color="gray.500" boxSize={3} />
                      <Text fontSize="xs" color="gray.500">
                        Updated: {formatDate(asset.priceDetails.lastUpdated)}
                      </Text>
                    </HStack>
                  )}
                </VStack>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box bg="#121212" py={8} borderTop="1px solid" borderColor="#2a2a2a">
        <Container maxW="7xl">
          <VStack spacing={4}>
            <Text color="gray.400" textAlign="center" fontSize="sm">
              © 2025 Affect.fund. All rights reserved.
            </Text>
            <Text fontSize="xs" color="gray.500" textAlign="center" maxW="2xl">
              Price data is updated daily and for informational purposes only. Not investment advice.
              Past performance does not guarantee future results.
            </Text>
          </VStack>
        </Container>
      </Box>
    </Box>
  )
}

export default PulsePage
