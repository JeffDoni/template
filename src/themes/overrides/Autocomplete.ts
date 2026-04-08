// ==============================|| OVERRIDES - AUTOCOMPLETE ||============================== //

export default function Autocomplete(theme: any) {
  return {
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            padding: '3px 9px'
          }
        },
        popupIndicator: {
          width: 'auto',
          height: 'auto'
        },
        clearIndicator: {
          width: 'auto',
          height: 'auto'
        },
        paper: {
          backgroundImage: 'none !important',
          backgroundColor: `${theme.palette.background.paper} !important`,
          borderRadius: theme.shape.borderRadius,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: theme.customShadows.z1
        },
        option: {
          '&[aria-selected="true"]': {
            backgroundColor: theme.palette.action.selected
          },
          '&.Mui-focused': {
            backgroundColor: theme.palette.action.hover
          }
        }
      }
    },
    MuiSelect: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none !important',
          backgroundColor: `${theme.palette.background.paper} !important`,
          borderRadius: theme.shape.borderRadius,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: theme.customShadows.z1
        }
      }
    }
  };
}
