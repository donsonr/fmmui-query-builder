import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
      light: '#f73378',
      dark: '#9a0036',
    },
    error: {
      main: '#d32f2f', // Enhanced contrast for text on white
    },
    warning: {
      main: '#ed6c02',
    },
    info: {
      main: '#0288d1',
    },
    success: {
      main: '#2e7d32',
    },
    grey: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#eeeeee',
      300: '#e0e0e0',
      400: '#bdbdbd',
      500: '#9e9e9e',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#212121', // High contrast black
      secondary: '#424242', // High contrast dark grey
      disabled: '#757575', // Meets 3:1 contrast ratio
    },
  },
  typography: {
    fontFamily: '"Lexend", Roboto, Arial, sans-serif',
    fontSize: 10, // Set base font size to 10px
    fontWeight: 500,
    body1: {
      fontSize: '0.625rem', // 10px
      fontWeight: 500,
    },
    body2: {
      fontSize: '0.625rem', // 10px
      fontWeight: 500,
    },
    button: {
      textTransform: 'none',
      fontSize: '0.625rem', // 10px
      fontWeight: 500,
    },
    h4: {
      fontSize: '0.875rem', // 14px for headings
      fontWeight: 500,
    },
    subtitle2: {
      fontSize: '0.625rem', // 10px
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontSize: '0.625rem', // 10px
          fontWeight: 500,
          '&:focus-visible': {
            outline: '2px solid rgb(37 99 235)',
            outlineOffset: '2px',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          fontSize: '0.625rem', // 10px
          fontWeight: 500,
          '&:focus-visible': {
            outline: '2px solid rgb(37 99 235)',
            outlineOffset: '2px',
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          '&:focus-visible': {
            outline: '2px solid rgb(37 99 235)',
            outlineOffset: '2px',
            borderRadius: '4px',
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          '&:focus-visible': {
            outline: '2px solid rgb(37 99 235)',
            outlineOffset: '2px',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '&.Mui-focused': {
              outline: 'none',
            },
            '&:focus-within': {
              outline: 'none',
            },
          },
          '& .MuiInputBase-input': {
            fontSize: '0.625rem', // 10px
            '&:focus-visible': {
              outline: 'none',
            },
          },
          '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgb(37 99 235)',
            borderWidth: '2px',
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          fontSize: '0.625rem', // 10px
          fontWeight: 500,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: '0.625rem', // 10px
          fontWeight: 500,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: '0.625rem', // 10px
          fontWeight: 500,
          padding: '4px 8px', // Reduced padding for tighter columns
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        label: {
          fontSize: '0.625rem', // 10px
          fontWeight: 500,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: '0.75rem', // 12px
          fontWeight: 500,
          fontFamily: '"Lexend", Roboto, Arial, sans-serif',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});
