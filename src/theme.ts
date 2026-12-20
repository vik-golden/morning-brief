import { createTheme } from '@mui/material/styles'

// Material 3 (baseline purple) tokens, mapped onto MUI's theme.
// MUI implements the Material 2 component set, so the M3 look comes from this theme:
// tonal colors, large corner radii, pill-shaped buttons and Roboto type.
const m3 = {
  primary: '#6750A4',
  onPrimary: '#FFFFFF',
  primaryContainer: '#EADDFF',
  onPrimaryContainer: '#21005D',
  secondaryContainer: '#E8DEF8',
  onSecondaryContainer: '#1D192B',
  surface: '#FEF7FF',
  surfaceContainer: '#F3EDF7',
  surfaceContainerHigh: '#ECE6F0',
  onSurface: '#1D1B20',
  onSurfaceVariant: '#49454F',
  outline: '#79747E',
  outlineVariant: '#CAC4D0',
}

export const tokens = m3

/** M3 Expressive springs as CSS curves. Spatial for movement, effects for color and opacity. */
export const motion = {
  spatialFast: '350ms cubic-bezier(0.42, 1.67, 0.21, 0.90)',
  spatialDefault: '500ms cubic-bezier(0.38, 1.21, 0.22, 1.00)',
  effectsFast: '150ms cubic-bezier(0.31, 0.94, 0.34, 1.00)',
  effectsDefault: '200ms cubic-bezier(0.34, 0.80, 0.34, 1.00)',
}

const focusRing = { outline: `3px solid ${m3.primary}`, outlineOffset: 2 }

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: m3.primary,
      contrastText: m3.onPrimary,
      light: m3.primaryContainer,
      dark: m3.onPrimaryContainer,
    },
    secondary: { main: '#625B71', light: m3.secondaryContainer, dark: m3.onSecondaryContainer },
    background: { default: m3.surface, paper: m3.surface },
    text: { primary: m3.onSurface, secondary: m3.onSurfaceVariant },
    divider: m3.outlineVariant,
  },
  // 1 so that borderRadius values in components read as pixels.
  shape: { borderRadius: 1 },
  typography: {
    fontFamily: '"Roboto", system-ui, sans-serif',
    h4: { fontSize: '1.75rem', lineHeight: 1.29, fontWeight: 500 },
    h5: { fontSize: '1.5rem', lineHeight: 1.33, fontWeight: 400 },
    h6: { fontSize: '1.125rem', fontWeight: 500 },
    body1: { fontSize: '1rem', lineHeight: 1.5, letterSpacing: '0.03em' },
    body2: { fontSize: '0.875rem', lineHeight: 1.43, letterSpacing: '0.018em' },
    button: { textTransform: 'none', fontWeight: 500, letterSpacing: '0.006em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { WebkitTextSizeAdjust: '100%' },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            transitionDuration: '0.01ms !important',
          },
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: { root: { '&.Mui-focusVisible': focusRing } },
    },
    MuiIconButton: {
      styleOverrides: { root: { width: 48, height: 48 } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 100,
          minHeight: 56,
          paddingInline: 24,
          transition: `border-radius ${motion.spatialFast}, background-color ${motion.effectsDefault}`,
          '&:active': { borderRadius: 16 },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          height: 'auto',
          minHeight: 48,
          paddingInline: 4,
          fontSize: '0.875rem',
          fontWeight: 500,
          transition: `border-radius ${motion.spatialFast}, background-color ${motion.effectsDefault}`,
        },
        label: { whiteSpace: 'normal' },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { borderRadius: 16 } },
    },
    MuiSlider: {
      styleOverrides: { root: { height: 4 }, thumb: { width: 20, height: 20 } },
    },
  },
})
