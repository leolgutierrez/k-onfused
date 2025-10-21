"use client";

import * as React from 'react';
import { CacheProvider, EmotionCache } from '@emotion/react';
import createCache from '@emotion/cache';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

// Cache de Emotion
const clientSideCache = createCache({ key: 'css', prepend: true });

// Tema MUI
const theme = createTheme({ palette: { mode: 'light' } });

interface MuiProvidersProps {
  children: React.ReactNode;
  emotionCache?: EmotionCache;
}

export function MuiProviders({ children, emotionCache = clientSideCache }: MuiProvidersProps) {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}
