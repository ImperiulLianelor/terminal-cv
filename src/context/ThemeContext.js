// src/context/ThemeContext.js

import React, { useState, createContext } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { themes } from '../styles/theme';

// Create a context for the theme
export const ThemeContext = createContext();

// Create a provider component
export const CustomThemeProvider = ({ children }) => {
    // State to hold the current theme name
    const [themeName, setThemeName] = useState('tokyoNight'); // Our default theme

    // Get the full theme object from the theme name
    const currentTheme = themes[themeName];

    return (
        <ThemeContext.Provider value={{ themeName, setThemeName }}>
            <StyledThemeProvider theme={currentTheme}>
                {children}
            </StyledThemeProvider>
        </ThemeContext.Provider>
    );
};