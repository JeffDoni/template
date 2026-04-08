// material-ui
import Box from '@mui/material/Box';

// project imports
import logoIcon from 'assets/images/logo/logo.png';

// Base 35px × 4 × 2 (dobro do tamanho anterior) — limitado ao pai com maxWidth/maxHeight 100%
const ICON_BASE = 35;
const ICON_SCALED = ICON_BASE * 4 * 2;

// ==============================|| LOGO ICON ||============================== //

export default function LogoIcon() {
  return (
    <Box
      component="img"
      src={logoIcon}
      alt="Gaideski"
      sx={{
        width: ICON_SCALED,
        height: ICON_SCALED,
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain',
        display: 'block'
      }}
    />
  );
}
