// material-ui
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

// project imports
import DrawerHeaderStyled from './DrawerHeaderStyled';
import Logo from 'components/logo';

import useConfig from 'hooks/useConfig';
import { MenuOrientation } from 'config';

interface Props {
  open: boolean;
}

// ==============================|| DRAWER HEADER ||============================== //

export default function DrawerHeader({ open }: Props) {
  // Logo só na AppBar (menu horizontal); drawer vertical começa no menu.
  const theme = useTheme();
  const downLG = useMediaQuery((t) => t.breakpoints.down('lg'));

  const { menuOrientation } = useConfig();
  const isHorizontal = menuOrientation === MenuOrientation.HORIZONTAL && !downLG;

  if (!isHorizontal) {
    return null;
  }

  return (
    <DrawerHeaderStyled
      open={open}
      sx={{
        minHeight: 'unset',
        width: { xs: '100%', lg: '424px' },
        paddingTop: { xs: '10px', lg: '0' },
        paddingBottom: { xs: '18px', lg: '0' },
        paddingLeft: { xs: '24px', lg: '0' }
      }}
    >
      <Logo
        isIcon={!open}
        sx={{
          width: open ? '90%' : '100%',
          maxWidth: '100%',
          height: theme.mixins.toolbar.minHeight,
          maxHeight: theme.mixins.toolbar.minHeight,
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
