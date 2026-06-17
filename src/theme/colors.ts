export const colors = {
  // Spotify brand colors
  spotifyGreen: '#1DB954',
  spotifyBlack: '#191414',
  spotifyDark: '#121212',
  spotifyGray: '#282828',
  spotifyLightGray: '#b3b3b3',
  spotifyWhite: '#FFFFFF',
  
  // Background colors
  background: '#121212',
  surface: '#181818',
  surfaceHighlight: '#282828',
  surfaceElevated: '#333333',
  
  // Text colors
  textPrimary: '#FFFFFF',
  textSecondary: '#B3B3B3',
  textTertiary: '#727272',
  textDisabled: '#535353',
  
  // UI elements
  error: '#e91429',
  success: '#1DB954',
  warning: '#ff9f43',
  info: '#54a0ff',
  
  // Gradients
  gradientStart: '#1DB954',
  gradientEnd: '#191414',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  
  // Border
  border: '#404040',
  borderLight: '#606060',
} as const;

export type Colors = typeof colors;
