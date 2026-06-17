import {colors, Colors} from './colors';
import {spacing, Spacing} from './spacing';
import {typography, Typography} from './typography';
import {shadows, Shadows} from './shadows';

export const theme = {
  colors,
  spacing,
  typography,
  shadows,
} as const;

export type Theme = typeof theme;
export type {Colors, Spacing, Typography, Shadows};
