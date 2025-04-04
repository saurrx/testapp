import { DefaultTheme } from 'react-native-paper';

// Berachain-inspired color palette
export const COLORS = {
  primary: '#87CEEB', // Light blue (sky background)
  secondary: '#2E8B57', // Green (forest/trees)
  accent: '#8B4513', // Brown (bear mascot)
  highlight: '#FFD700', // Yellow (sun/moon)
  background: '#F0F8FF', // Very light blue
  surface: '#FFFFFF',
  text: '#333333',
  textLight: '#FFFFFF',
  error: '#B00020',
  disabled: '#BDBDBD',
  placeholder: '#9E9E9E',
  backdrop: 'rgba(0, 0, 0, 0.5)',
  notification: '#F50057',
  card: '#FFFFFF',
  border: '#E0E0E0',
  buttonPrimary: '#9370DB', // Purple accent for buttons
};

// Berachain app theme
export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    accent: COLORS.accent,
    background: COLORS.background,
    surface: COLORS.surface,
    text: COLORS.text,
    error: COLORS.error,
    disabled: COLORS.disabled,
    placeholder: COLORS.placeholder,
    backdrop: COLORS.backdrop,
    notification: COLORS.notification,
    card: COLORS.card,
    border: COLORS.border,
  },
  roundness: 12,
  fonts: {
    ...DefaultTheme.fonts,
    regular: {
      fontFamily: 'System',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    light: {
      fontFamily: 'System',
      fontWeight: '300',
    },
    thin: {
      fontFamily: 'System',
      fontWeight: '100',
    },
  },
};

// Typography styles
export const TYPOGRAPHY = {
  heading1: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  heading2: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  heading3: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  heading4: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  body1: {
    fontSize: 16,
    color: COLORS.text,
  },
  body2: {
    fontSize: 14,
    color: COLORS.text,
  },
  caption: {
    fontSize: 12,
    color: COLORS.placeholder,
  },
  button: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textLight,
  },
  monospace: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: COLORS.text,
  },
};

// Spacing constants
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Border radius constants
export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 9999,
};

// Shadow styles
export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
};

export default {
  COLORS,
  TYPOGRAPHY,
  SPACING,
  BORDER_RADIUS,
  SHADOWS,
  theme,
};
