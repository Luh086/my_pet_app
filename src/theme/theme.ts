import { Platform } from 'react-native';

export const theme = {
  colors: {
    primary: '#10b981',    // emerald
    primaryDark: '#059669',
    bg: '#0b1020',         // fundo escuro elegante
    card: '#111827',       // cards
    surface: '#1f2937',    // inputs/botões tonais
    text: '#e5e7eb',
    muted: '#9ca3af',
    error: '#ef4444',
    divider: '#374151',
  },
  spacing: (n: number) => n * 8,
  radius: 14,
  shadow: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOpacity: 0.15,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 8 },
    },
    android: { elevation: 6 },
  }),
  typography: {
    h1: { fontSize: 28, fontWeight: '800', letterSpacing: 0.2 },
    h2: { fontSize: 20, fontWeight: '700' },
    body: { fontSize: 15, lineHeight: 22 },
    small: { fontSize: 13 },
  },
};
