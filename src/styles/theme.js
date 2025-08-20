// src/styles/themes.js

const baseFonts = {
    main: "'Fira Code', monospace",
    sizes: {
        medium: '1em',
    },
};

const tokyoNight = {
    name: 'tokyoNight',
    colors: {
        background: '#1a1b26',
        foreground: '#a9b1d6',
        primary: '#7aa2f7',
        yellow: '#e0af68',
        green: '#9ece6a',
        red: '#f7768e',
        comment: '#565f89',
    },
    fonts: baseFonts,
};

const dracula = {
    name: 'dracula',
    colors: {
        background: '#282a36',
        foreground: '#f8f8f2',
        primary: '#bd93f9',
        green: '#50fa7b',
        yellow: '#f1fa8c',
        red: '#ff5555',
        comment: '#6272a4',
    },
    fonts: baseFonts,
};

const solarizedLight = {
    name: 'solarizedLight',
    colors: {
        background: '#fdf6e3',
        foreground: '#657b83',
        primary: '#268bd2',
        green: '#859900',
        yellow: '#b58900',
        red: '#dc322f',
        comment: '#93a1a1',
    },
    fonts: baseFonts,
};

const nord = {
    name: 'nord',
    colors: {
        background: '#2E3440',
        foreground: '#D8DEE9',
        primary: '#81A1C1',
        green: '#A3BE8C',
        yellow: '#EBCB8B',
        red: '#BF616A',
        comment: '#4C566A',
    },
    fonts: baseFonts,
};

export const themes = {
    tokyoNight,
    dracula,
    solarizedLight,
    nord,
};

// Also export a list of theme names for our command processor
export const themeNames = Object.keys(themes);