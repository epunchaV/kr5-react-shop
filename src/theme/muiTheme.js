import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1d4ed8',
      light: '#3b82f6',
      dark: '#1e3a8a'
    },
    secondary: {
      main: '#7c3aed',
      light: '#a78bfa',
      dark: '#5b21b6'
    },
    success: {
      main: '#15803d'
    },
    warning: {
      main: '#d97706'
    },
    error: {
      main: '#b91c1c'
    },
    background: {
      default: '#f1f5f9',
      paper: '#ffffff'
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569'
    }
  },
  shape: {
    borderRadius: 14
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    h3: {
      fontWeight: 800,
      letterSpacing: '-0.02em'
    },
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.01em'
    },
    h5: {
      fontWeight: 700
    },
    h6: {
      fontWeight: 600
    },
    button: {
      textTransform: 'none',
      fontWeight: 600
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          paddingInline: 18,
          transition: 'transform 0.16s ease, background-color 0.2s ease, box-shadow 0.2s ease',
          '&:active': {
            transform: 'scale(0.97)'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
          animation: 'cardAppear 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
          transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 14px 30px rgba(15, 23, 42, 0.12)'
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          border: '1px solid #e2e8f0',
          transition: 'box-shadow 0.25s ease, transform 0.25s ease'
        }
      }
    },
    MuiBadge: {
      styleOverrides: {
        badge: {
          transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }
      }
    }
  }
});