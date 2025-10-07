import { extendTheme } from '@chakra-ui/react'

const theme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  colors: {
    // Spotify-inspired color palette
    spotify: {
      50: '#f0fff4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#1DB954', // Main Spotify Green
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    brand: {
      50: '#f0fff4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#1DB954', // Spotify Green as brand color
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    gray: {
      50: '#fafafa',
      100: '#f4f4f5',
      200: '#e4e4e7',
      300: '#d4d4d8',
      400: '#a1a1aa',
      500: '#71717a',
      600: '#52525b',
      700: '#3f3f46',
      800: '#27272a',
      900: '#191414', // Spotify Black
    },
    dark: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#191414', // Spotify Black
    },
    success: {
      50: '#f0fff4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#1DB954', // Spotify Green
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    danger: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
    },
    // Additional colors for fund categories
    tech: {
      500: '#3b82f6', // Blue for tech
    },
    crypto: {
      500: '#f59e0b', // Amber for crypto
    },
    healthcare: {
      500: '#10b981', // Emerald for healthcare
    },
    finance: {
      500: '#8b5cf6', // Purple for finance
    },
    consumer: {
      500: '#ef4444', // Red for consumer
    },
    energy: {
      500: '#f97316', // Orange for energy
    }
  },
  fonts: {
    heading: 'Circular, Inter, system-ui, sans-serif', // Spotify uses Circular
    body: 'Circular, Inter, system-ui, sans-serif',
  },
  styles: {
    global: {
      body: {
        bg: '#191414', // Spotify Black
        color: 'white',
      },
    },
  },
  components: {
    Button: {
      variants: {
        spotify: {
          bg: '#1DB954',
          color: 'white',
          _hover: {
            bg: '#1ed760',
            transform: 'scale(1.05)',
          },
          _active: {
            bg: '#1aa34a',
          },
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          bg: '#1a1a1a',
          border: '1px solid',
          borderColor: '#2a2a2a',
        },
      },
    },
  },
})

export default theme
