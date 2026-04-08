// material-ui
import { Theme } from '@mui/material/styles';
// types
import { CustomGradientProps } from 'types/theme';
import { PresetColor } from 'types/config';

// ==============================|| CUSTOM GRADIENTS ||============================== //
/** Superfícies em branco sólido (sem gradiente) para máxima legibilidade. */
export default function CustomGradients(_theme: Theme, _presetColor?: PresetColor): CustomGradientProps {
  return {
    appBg: 'none',
    paperBg: 'none',
    toolbarBg: 'none'
  };
}
