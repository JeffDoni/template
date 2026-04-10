// types
import { DefaultConfigProps } from 'types/config';

// ==============================|| THEME CONSTANT ||============================== //

export const twitterColor = '#1DA1F2';
export const facebookColor = '#3b5998';
export const linkedInColor = '#0e76a8';

// === PALETA (alinhada ao site gaideskicontabilidade.com.br / Elementor kit) ===
export const BRAND_NAVY = '#01427A';
export const BRAND_GOLD = '#9C0A0D';
export const BRAND_IVORY = '#FFFFFF';

// Função para obter cores adaptativas ao tema
export const getBrandColors = (isDark: boolean) => ({
  navy: BRAND_NAVY,
  gold: isDark ? '#C44A4D' : BRAND_GOLD,
  ivory: isDark ? '#E8EEF3' : BRAND_IVORY
});

/**
 * Quando true (via .env `VITE_APP_USE_MOCK=true`), o login e as chamadas HTTP
 * usam dados simulados — sem backend. Para produção, defina `VITE_APP_USE_MOCK=false`.
 */
export const USE_MOCK_API = import.meta.env.VITE_APP_USE_MOCK === 'true';

export const APP_DEFAULT_PATH = '/devices';
export const HORIZONTAL_MAX_ITEM = 7;
export const DRAWER_WIDTH = 260;
export const MINI_DRAWER_WIDTH = 60;

export enum SimpleLayoutType {
  SIMPLE = 'simple',
  LANDING = 'landing'
}

export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark'
}

export enum MenuOrientation {
  VERTICAL = 'vertical',
  HORIZONTAL = 'horizontal'
}

export enum ThemeDirection {
  LTR = 'ltr',
  RTL = 'rtl'
}

export enum NavActionType {
  FUNCTION = 'function',
  LINK = 'link'
}

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female'
}

export enum DropzoneType {
  DEFAULT = 'default',
  STANDARD = 'standard'
}

export enum AuthProvider {
  JWT = 'jwt'
}

export const APP_AUTH: AuthProvider = AuthProvider.JWT;

// ==============================|| THEME CONFIG ||============================== //

const config: DefaultConfigProps = {
  fontFamily: `'Merriweather', 'Public Sans', sans-serif`,
  i18n: 'pt-BR',
  menuOrientation: MenuOrientation.VERTICAL,
  miniDrawer: false,
  container: true,
  mode: ThemeMode.LIGHT,
  presetColor: 'theme1',
  themeDirection: ThemeDirection.LTR
};

export default config;
