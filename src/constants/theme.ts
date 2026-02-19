import { Fonts as CustomFonts } from './fonts';

export { Fonts } from './fonts';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';
const errorColor = '#E53935';

export const Colors = {
  light: {
    text: '#11181C',
    textSecondary: '#687076',
    background: '#fff',
    primary: '#6C38CC',
    primaryAlpha: 'rgba(108, 56, 204, 0.1)',
    primaryHover: '#452481',
    secondary: '#A97BFF',
    success: '#34C759',
    warning: '#FFCC00',
    link: '#A97BFF',
    gray: '#AFB2BF',
    error: errorColor,
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    white: '#fff',
    overlayBackground: 'rgba(0,0,0,0.4)',
    iconGray: '#808080',
    headerBackground: '#D0D0D0',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    background: '#2E2D3D',
    tint: tintColorDark,
    primary: '#6C38CC',
    primaryAlpha: 'rgba(108, 56, 204, 0.1)',
    primaryHover: '#452481',
    secondary: '#A97BFF',
    success: '#32D74B',
    warning: '#FFD60A',
    link: '#A97BFF',
    gray: '#AFB2BF',
    error: errorColor,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    white: '#fff',
    overlayBackground: 'rgba(0,0,0,0.4)',
    iconGray: '#808080',
    headerBackground: '#353636',
  },
};

export const SizeTokens = {
  thin: 1,
  xxs: 2,
  xs: 4,
  xsm: 6,
  sm: 8,
  s: 10,
  md: 12,
  smd: 15,
  lg: 16,
  iconSmall: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  xxxxl: 32,
  xxxxxl: 36,
  xxxxxxl: 40,
  headerHeight: 250,
  headerIconSize: 310,
  headerImageOffsetBottom: -90,
  headerImageOffsetLeft: -35,
  imageSmall: 100,
  logoWidth: 290,
  logoHeight: 178,
  logoSmall: 60,
  buttonMinWidth: 100,
  inputMinHeight: 56,
  borderWidthMedium: 2,
  opacityPressed: 0.7,
  overlayOpacity: 0.4,
  zIndexOverlay: 9999,
  headerTitleBarHeight: 44,
  bottomTabBarHeight: 70,
};

export const Typography = {
  h1: {
    fontFamily: CustomFonts.bold,
    fontSize: SizeTokens.xxxxl,
    lineHeight: SizeTokens.xxxxxl,
  },
  h2: {
    fontFamily: CustomFonts.bold,
    fontSize: SizeTokens.xxxl,
    lineHeight: SizeTokens.xxxxl,
  },
  h3: {
    fontFamily: CustomFonts.semiBold,
    fontSize: SizeTokens.xxl,
    lineHeight: SizeTokens.xxxl,
  },
  subtitle: {
    fontFamily: CustomFonts.medium,
    fontSize: SizeTokens.xl,
    lineHeight: SizeTokens.xxl,
  },
  body: {
    fontFamily: CustomFonts.regular,
    fontSize: SizeTokens.lg,
    lineHeight: SizeTokens.xxl,
  },
  bodySmall: {
    fontFamily: CustomFonts.regular,
    fontSize: SizeTokens.md,
    lineHeight: SizeTokens.lg,
  },
  label: {
    fontFamily: CustomFonts.medium,
    fontSize: SizeTokens.lg,
  },
  button: {
    fontFamily: CustomFonts.semiBold,
    fontSize: SizeTokens.lg,
  },
  error: {
    fontFamily: CustomFonts.regular,
    fontSize: SizeTokens.md,
    color: Colors.light.error,
  },
};
