//material-ui
import { PaletteColorOptions } from '@mui/material/styles';

//project-import
import { ThemeMode } from 'config';

//assets
import { PalettesProps } from '@ant-design/colors';

// types
import { PaletteThemeProps } from 'types/theme';

// ==============================|| PRESET THEME - DEFAULT ||============================== //

export default function Theme1(colors: PalettesProps, mode: ThemeMode): PaletteThemeProps {
  const { grey } = colors;
  const greyColors: PaletteColorOptions = {
    0: grey[0],
    50: grey[1],
    100: grey[2],
    200: grey[3],
    300: grey[4],
    400: grey[5],
    500: grey[6],
    600: grey[7],
    700: grey[8],
    800: grey[9],
    900: grey[10],
    A50: grey[15],
    A100: grey[11],
    A200: grey[12],
    A400: grey[13],
    A700: grey[14],
    A800: grey[16]
  };
  const contrastText = '#fff';
  // Texto sobre primária: branco no azul #01427A (site Gaideski Contábil)
  const primaryContrastText = '#FFFFFF';

  // Escala derivada de #01427A (Elementor global do site)
  let primaryColors = [
    '#E8EEF3',
    '#D1DDE8',
    '#A3BBD2',
    '#6B93B8',
    '#356891',
    '#01427A',
    '#013863',
    '#012E52',
    '#012441',
    '#011A30'
  ];
  // Acento vermelho #9C0A0D + sucesso #40C266 (home Elementor)
  let errorColors = ['#FCE8E9', '#E8A5A7', '#C73E42', '#9C0A0D', '#6B0709'];
  let warningColors = ['#FFF6D0', '#FFCF4E', '#FFB814', '#DB970E', '#935B06'];
  let infoColors = ['#E8EEF3', '#B3C9D9', '#7EA4BF', '#01427A', '#012E52'];
  let successColors = ['#E8F8EC', '#A8E6B8', '#70D890', '#40C266', '#2A7D45'];

  if (mode === ThemeMode.DARK) {
    primaryColors = [
      '#0A1621',
      '#0F2233',
      '#152E45',
      '#1C3A57',
      '#244669',
      '#356891',
      '#4A7FA3',
      '#6B93B8',
      '#9CB5CC',
      '#E8EEF3'
    ];
    errorColors = ['#2a1414', '#8c2e30', '#b83d3f', '#e06668', '#fce8e9'];
    warningColors = ['#342a1a', '#83631a', '#dda116', '#e9ba3a', '#fbefb5'];
    infoColors = ['#0F2233', '#244669', '#356891', '#6B93B8', '#E8EEF3'];
    successColors = ['#142018', '#2d5c3a', '#40C266', '#70D890', '#e8f8ec'];
  }

  return {
    primary: {
      lighter: primaryColors[0],
      100: primaryColors[1],
      200: primaryColors[2],
      light: primaryColors[3],
      400: primaryColors[4],
      main: primaryColors[5],
      dark: primaryColors[6],
      700: primaryColors[7],
      darker: primaryColors[8],
      900: primaryColors[9],
      contrastText: primaryContrastText
    },
    secondary: {
      lighter: greyColors[100],
      100: greyColors[100],
      200: greyColors[200],
      light: greyColors[300],
      400: greyColors[400],
      main: greyColors[500]!,
      600: greyColors[600],
      dark: greyColors[700],
      800: greyColors[800],
      darker: greyColors[900],
      A100: greyColors[0],
      A200: greyColors.A400,
      A300: greyColors.A700,
      contrastText: greyColors[0]
    },
    error: {
      lighter: errorColors[0],
      light: errorColors[1],
      main: errorColors[2],
      dark: errorColors[3],
      darker: errorColors[4],
      contrastText
    },
    warning: {
      lighter: warningColors[0],
      light: warningColors[1],
      main: warningColors[2],
      dark: warningColors[3],
      darker: warningColors[4],
      contrastText: greyColors[100]
    },
    info: {
      lighter: infoColors[0],
      light: infoColors[1],
      main: infoColors[2],
      dark: infoColors[3],
      darker: infoColors[4],
      contrastText
    },
    success: {
      lighter: successColors[0],
      light: successColors[1],
      main: successColors[2],
      dark: successColors[3],
      darker: successColors[4],
      contrastText
    },
    grey: greyColors
  };
}
