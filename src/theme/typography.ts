export const typography = {
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 48,
  } as const,
  
  // Font weights
  fontWeight: {
    light: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
    bold: '700' as const,
    black: '900' as const,
  } as const,
  
  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  } as const,
  
  // Font families
  fontFamily: {
    regular: 'CircularStd-Regular',
    medium: 'CircularStd-Medium',
    bold: 'CircularStd-Bold',
  },
} as const;

export type Typography = typeof typography;
