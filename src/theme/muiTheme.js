import { createTheme } from '@mui/material/styles';

export function getMuiTheme(mode = 'light') {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#60a5fa' : '#1d4ed8',
        light: '#93c5fd',
        dark: '#1e3a8a'
      },
      secondary: {
        main: isDark ? '#a78bfa' : '#7c3aed'
      },
      success: {
        main: isDark ? '#4ade80' : '#15803d'
      },
      warning: {
        main: isDark ? '#fbbf24' : '#d97706'
      },
      error: {
        main: isDark ? '#f87171' : '#b91c1c'
      },
      background: {
        default: isDark ? '#0b1120' : '#f1f5f9',
        paper: isDark ? '#1e293b' : '#ffffff'
      },
      text: {
        primary: isDark ? '#f8fafc' : '#0f172a',
        secondary: isDark ? '#94a3b8' : '#475569'
      }
    },
    shape: {
      borderRadius: 14
    },
    typography: {
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
      h3: { fontWeight: 800, letterSpacing: '-0.02em' },
      h4: { fontWeight: 700, letterSpacing: '-0.01em' },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600 }
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            transition: 'background-color 0.35s ease, color 0.35s ease'
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingInline: 18,
            transition:
              'transform 0.16s ease, background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
            '&:active': {
              transform: 'scale(0.97)'
            }
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
            boxShadow: isDark
              ? '0 4px 20px rgba(0, 0, 0, 0.35)'
              : '0 4px 20px rgba(15, 23, 42, 0.05)',
            animation: 'cardAppear 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
            transition:
              'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, background-color 0.35s ease, border-color 0.35s ease',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: isDark
                ? '0 14px 30px rgba(0, 0, 0, 0.5)'
                : '0 14px 30px rgba(15, 23, 42, 0.12)'
            }
          }
        }
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
            transition:
              'background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease, box-shadow 0.25s ease'
          }
        }
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            borderColor: isDark ? '#334155' : '#e2e8f0',
            transition: 'background-color 0.35s ease, border-color 0.35s ease'
          }
        }
      }
    }
  });
}