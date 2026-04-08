// material-ui
import { Theme } from '@mui/material/styles';

// ==============================|| OVERRIDES - TOOLTIP ||============================== //

export default function Tooltip(theme: Theme) {
  return {
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundImage: 'none !important',
          backgroundColor: `${theme.palette.grey[100]} !important`,
          color: `${theme.palette.text.primary} !important`,
          borderRadius: theme.shape.borderRadius,
          fontSize: '0.75rem',
          padding: '8px 12px',
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: theme.customShadows.z1
        },
        arrow: { color: `${theme.palette.grey[100]} !important` }
      }
    }
  };
}
