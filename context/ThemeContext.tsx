
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import type { Theme, AccentColor, ThemeContextType } from '../types';

const defaultState: ThemeContextType = {
  theme: 'dark',
  accentColor: 'blue',
  setTheme: () => {},
  setAccentColor: () => {},
};

const ThemeContext = createContext<ThemeContextType>(defaultState);

const ACCENT_COLOR_MAP: Record<AccentColor, Record<string, string>> = {
    blue: {
        '--accent-default': '217 91% 60%',
        '--accent-foreground': '210 40% 98%',
    },
    pink: {
        '--accent-default': '340 82% 53%',
        '--accent-foreground': '330 40% 98%',
    },
    green: {
        '--accent-default': '142 76% 36%',
        '--accent-foreground': '142 40% 98%',
    },
    gold: {
        '--accent-default': '45 93% 47%',
        '--accent-foreground': '45 40% 98%',
    },
};


export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [accentColor, setAccentColor] = useState<AccentColor>('blue');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark', 'neon');
    
    if (theme === 'neon') {
        root.classList.add('dark'); // Neon is a variant of dark
    } else {
        root.classList.add(theme);
    }

    const accent = ACCENT_COLOR_MAP[accentColor];
    Object.entries(accent).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });

  }, [theme, accentColor]);

  return (
    <ThemeContext.Provider value={{ theme, accentColor, setTheme, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
