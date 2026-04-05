import React, { createContext, useContext, useState, useEffect } from 'react';

const darkTheme = {
  bgDeep:       "#060016",
  bgBase:       "#0A0020",
  bgCard:       "#100828",
  bgHover:      "#160d30",
  bgItem:       "rgba(255,255,255,0.025)",
  border:       "rgba(139,92,246,0.18)",
  borderActive: "rgba(139,92,246,0.5)",
  accent:       "#a78bfa",
  accentDim:    "rgba(167,139,250,0.14)",
  accentBright: "#c4b5fd",
  purple:       "#7c3aed",
  purpleDim:    "rgba(124,58,237,0.18)",
  pink:         "#e879f9",
  pinkDim:      "rgba(232,121,249,0.13)",
  textPrimary:  "#ede9fe",
  textSecond:   "#7c6fa0",
  textMuted:    "#3d2f5c",
  green:        "#34d399",
  red:          "#f87171",
  amber:        "#fbbf24",
  gradMain:     "linear-gradient(135deg, #a78bfa, #e879f9)",
  gradBar:      "linear-gradient(90deg, #7c3aed, #a78bfa, #e879f9)",
};

const lightTheme = {
  bgDeep:       "#F3F4F6",
  bgBase:       "#F9FAFB",
  bgCard:       "#FFFFFF",
  bgHover:      "#F3F4F6",
  bgItem:       "rgba(0,0,0,0.03)",
  border:       "rgba(139,92,246,0.25)",
  borderActive: "rgba(139,92,246,0.8)",
  accent:       "#8b5cf6",
  accentDim:    "rgba(139,92,246,0.1)",
  accentBright: "#7c3aed",
  purple:       "#6d28d9",
  purpleDim:    "rgba(109,40,217,0.1)",
  pink:         "#d946ef",
  pinkDim:      "rgba(217,70,239,0.1)",
  textPrimary:  "#111827",
  textSecond:   "#4B5563",
  textMuted:    "#9CA3AF",
  green:        "#10b981",
  red:          "#ef4444",
  amber:        "#f59e0b",
  gradMain:     "linear-gradient(135deg, #8b5cf6, #d946ef)",
  gradBar:      "linear-gradient(90deg, #7c3aed, #8b5cf6, #d946ef)",
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Try reading from localStorage, default to dark
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
    } catch (e) {
      console.error(e);
    }
    return true; // Default to dark theme
  });

  const toggleTheme = () => {
    setIsDark(prev => {
      const newTheme = !prev;
      try {
        localStorage.setItem('theme', newTheme ? 'dark' : 'light');
      } catch (e) {}
      return newTheme;
    });
  };

  const currentTheme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ C: currentTheme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
