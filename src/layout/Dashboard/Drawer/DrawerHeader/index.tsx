// material-ui
import useMediaQuery from '@mui/material/useMediaQuery';

// project imports
import DrawerHeaderStyled from './DrawerHeaderStyled';
import Logo from 'components/logo';

import useConfig from 'hooks/useConfig';
import { MenuOrientation } from 'config';

interface Props {
  open: boolean;
}

// Altura útil do logo = 2× toolbar (dobro do slot anterior de ~60px)
const LOGO_SLOT_HEIGHT_MULT = 2;

// ==============================|| DRAWER HEADER ||============================== //

export default function DrawerHeader({ open }: Props) {
  const downLG = useMediaQuery((theme) => theme.breakpoints.down('lg'));

  const { menuOrientation } = useConfig();
  const isHorizontal = menuOrientation === MenuOrientation.HORIZONTAL && !downLG;

  return (
    <DrawerHeaderStyled
      open={open}
      sx={{
        // 2×60px logo + padding vertical 8+8
        minHeight: isHorizontal ? 'unset' : (theme) => Number(theme.mixins.toolbar.minHeight) * LOGO_SLOT_HEIGHT_MULT + 16,
        width: isHorizontal ? { xs: '100%', lg: '424px' } : 'initial',
        paddingTop: isHorizontal ? { xs: '10px', lg: '0' } : '8px',
        paddingBottom: isHorizontal ? { xs: '18px', lg: '0' } : '8px',
        paddingLeft: isHorizontal ? { xs: '24px', lg: '0' } : open ? '24px' : 0
      }}
    >
      <Logo
        isIcon={!open}
        sx={{
          width: open ? '90%' : '100%',
          maxWidth: '100%',
          height: (theme) =>
            isHorizontal
              ? theme.mixins.toolbar.minHeight
              : Number(theme.mixins.toolbar.minHeight) * LOGO_SLOT_HEIGHT_MULT,
          maxHeight: (theme) =>
            isHorizontal
              ? theme.mixins.toolbar.minHeight
              : Number(theme.mixins.toolbar.minHeight) * LOGO_SLOT_HEIGHT_MULT,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
          overflow: 'hidden'
        }}
      />
    </DrawerHeaderStyled>
  );
}
