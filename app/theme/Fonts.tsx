import { Platform } from 'react-native';

// Font Family Configuration
// Using Inter font with system font fallbacks
const FontFamily = {
  regular: Platform.select({
    ios: 'Inter-Regular',
    android: 'Inter-Regular',
  }) || 'System',
  medium: Platform.select({
    ios: 'Inter-Medium',
    android: 'Inter-Medium',
  }) || 'System',
  semiBold: Platform.select({
    ios: 'Inter-SemiBold',
    android: 'Inter-SemiBold',
  }) || 'System',
  bold: Platform.select({
    ios: 'Inter-Bold',
    android: 'Inter-Bold',
  }) || 'System',
  light: Platform.select({
    ios: 'Inter-Light',
    android: 'Inter-Light',
  }) || 'System',
};

export const Fonts = {
  // Font Families
  ...FontFamily,

  // Font Sizes (Based on screenshot)
  fontSize10: 10,
  fontSize12: 12,
  fontSize14: 14,
  fontSize16: 16,
  fontSize18: 18,
  fontSize20: 20,
  fontSize22: 22,
  fontSize24: 24,
  fontSize28: 28,
  fontSize32: 32,
  fontSize36: 36,
  fontSize40: 40,

  // Font Weights (for system fonts fallback)
  fontWeight300: '300' as const,
  fontWeight400: '400' as const,
  fontWeight500: '500' as const,
  fontWeight600: '600' as const,
  fontWeight700: '700' as const,
  fontWeight800: '800' as const,
};

