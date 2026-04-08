import { ReactNode, useMemo } from 'react';

// material-ui
import { createTheme, StyledEngineProvider, ThemeOptions, ThemeProvider, Theme, TypographyVariantsOptions } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// project imports
import useConfig from 'hooks/useConfig';
import Palette from './palette';
import Typography from './typography';
import CustomShadows from './shadows';
import componentsOverride from './overrides';
import CustomGradients from './gradients';

// types
import { CustomShadowProps, CustomGradientProps } from 'types/theme';

// types
type ThemeCustomizationProps = {
  children: ReactNode;
};

// ==============================|| DEFAULT THEME - MAIN ||============================== //

export default function ThemeCustomization({ children }: ThemeCustomizationProps) {
  const { themeDirection, mode, presetColor, fontFamily } = useConfig();

  const theme: Theme = useMemo<Theme>(() => Palette(mode, presetColor), [mode, presetColor]);

  const themeTypography: TypographyVariantsOptions = useMemo<TypographyVariantsOptions>(() => Typography(fontFamily), [fontFamily]);

  const themeCustomShadows: CustomShadowProps = useMemo<CustomShadowProps>(() => CustomShadows(theme), [theme]);
  const themeCustomGradients: CustomGradientProps = useMemo<CustomGradientProps>(
    () => CustomGradients(theme, presetColor),
    [theme, presetColor]
  );

  const themeOptions: ThemeOptions = useMemo(
    () => ({
      breakpoints: {
        values: {
          xs: 0,
          sm: 768,
          md: 1024,
          lg: 1266,
          xl: 1440
        }
      },
      direction: themeDirection,
      shape: { borderRadius: 12 },
      mixins: {
        toolbar: {
          minHeight: 60,
          paddingTop: 8,
          paddingBottom: 8
        }
      },
      palette: theme.palette,
      customShadows: themeCustomShadows,
      customGradients: themeCustomGradients,
      typography: themeTypography
    }),
    [themeDirection, theme, themeTypography, themeCustomShadows, themeCustomGradients]
  );

  const themes: Theme = createTheme(themeOptions);
  themes.components = componentsOverride(themes);

  // Fundo global alinhado ao site (default #F9F9F9)
  themes.components = {
    ...themes.components,
    MuiCssBaseline: {
      styleOverrides: {
        'html, body, #root': {
          minHeight: '100%',
          backgroundColor: themes.palette.background.default,
          backgroundImage: 'none'
        }
      }
    },
    // SUPERFÍCIES: fundo branco sólido (legibilidade)
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`,
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`,
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none'
        },
        elevation1: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`,
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none'
        },
        elevation2: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`
        },
        elevation3: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`
        },
        outlined: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        root: {
          '& .MuiBackdrop-root': {
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            backgroundColor: 'rgba(0,0,0,0.45)'
          }
        },
        paper: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`,
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none'
        }
      }
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`,
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          border: `1px solid ${themes.palette.divider}`,
          color: `${themes.palette.text.primary} !important`,
          boxShadow: themes.customShadows.z1,
          '& .MuiList-root': {
            color: `${themes.palette.text.primary} !important`,
            background: 'transparent'
          }
        }
      }
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          color: `${themes.palette.text.primary} !important`,
          backgroundColor: 'transparent',
          '&:hover': {
            backgroundColor: themes.palette.action.hover
          },
          '&.Mui-selected': {
            backgroundColor: themes.palette.action.selected
          },
          '&.Mui-selected:hover': { backgroundColor: themes.palette.action.selected }
        }
      }
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`,
          border: `1px solid ${themes.palette.divider}`,
          boxShadow: themes.customShadows.z1
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.background.paper} !important`,
          border: `1px solid ${themes.palette.divider}`,
          boxShadow: themes.customShadows.z1
        }
      }
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundImage: 'none !important',
          backgroundColor: `${themes.palette.grey[100]} !important`,
          color: `${themes.palette.text.primary} !important`,
          border: `1px solid ${themes.palette.divider}`,
          boxShadow: themes.customShadows.z1,
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none'
        },
        arrow: {
          color: `${themes.palette.grey[100]} !important`
        }
      }
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          backgroundColor: 'rgba(0,0,0,.35)'
        }
      }
    },
    MuiSnackbar: {
      styleOverrides: {
        root: {
          '& .MuiSnackbarContent-root': {
            backgroundColor: `${themes.palette.background.paper} !important`,
            backgroundImage: 'none !important',
            color: `${themes.palette.text.primary} !important`,
            backdropFilter: 'blur(10px) saturate(120%)',
            WebkitBackdropFilter: 'blur(10px) saturate(120%)',
            border: '1px solid rgba(255,255,255,.08)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }
        }
      }
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          backgroundColor: `${themes.palette.background.paper} !important`,
          backgroundImage: 'none !important',
          color: `${themes.palette.text.primary} !important`,
          backdropFilter: 'blur(10px) saturate(120%)',
          WebkitBackdropFilter: 'blur(10px) saturate(120%)',
          border: '1px solid rgba(255,255,255,.08)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
        }
      }
    }
  };

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={themes}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </StyledEngineProvider>
  );
}
