// src/App.js

import React from 'react';
import styled from 'styled-components';
import { GlobalStyle } from './styles/GlobalStyle';
import Terminal from './components/Terminal';
import { CustomThemeProvider } from './context/ThemeContext';

const AppContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
`;

function App() {

  return (
    <CustomThemeProvider>
      <GlobalStyle />
      <AppContainer>
        <Terminal />
      </AppContainer>
    </CustomThemeProvider>
  );
}

export default App;