// material-ui
import Box from '@mui/material/Box';

// project imports
import logo from 'assets/images/logo/logo.png';

// Base ~50px × 4 × 2 (dobro) — encolhe dentro do pai se necessário
const MAIN_BASE = 50;
const MAIN_SCALED = MAIN_BASE * 4 * 2;

// ==============================|| LOGO ||============================== //

export default function LogoMain({ reverse }: { reverse?: boolean }) {
  return (
    <Box
      sx={{
        p: 0.5,
        width: '100%',
        height: '100%',
        minWidth: 0,
        minHeight: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box'
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="Gaideski"
        sx={{
          width: MAIN_SCALED,
          height: MAIN_SCALED,
          maxWidth: '100%',
          maxHeight: '100%',
          objectFit: 'contain',
          display: 'block'
        }}
      />
    </Box>
  );
}
