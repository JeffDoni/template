// src/themes/overrides/Paper.ts
import { Theme } from '@mui/material/styles';

// ==============================|| OVERRIDES - PAPER ||============================== //

export default function Paper(theme: Theme) {
  return {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none !important',
          backgroundColor: `${theme.palette.background.paper} !important`,
          borderRadius: theme.shape.borderRadius,
          boxShadow: theme.customShadows?.z1 || theme.shadows[1],

          '&.solid-menu': {
            backgroundColor: `${theme.palette.background.paper} !important`,
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none'
          }
        }
      }
    }
  };
}
