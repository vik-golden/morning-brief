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
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Roboto", system-ui, sans-serif',
    h4: { fontSize: '1.75rem', lineHeight: 1.29, fontWeight: 400 },
    h5: { fontSize: '1.5rem', lineHeight: 1.33, fontWeight: 400 },
    h6: { fontSize: '1.125rem', fontWeight: 500 },
    body1: { fontSize: '1rem', lineHeight: 1.5, letterSpacing: '0.03em' },
    body2: { fontSize: '0.875rem', lineHeight: 1.43, letterSpacing: '0.018em' },
    button: { textTransform: 'none', fontWeight: 500, letterSpacing: '0.006em' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 100, minHeight: 48, paddingInline: 24 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, height: 40, fontSize: '0.875rem', fontWeight: 500 },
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
