import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from './theme';
import QueryBuilder from './components/QueryBuilder/QueryBuilder';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <main role="main" aria-label="Query Builder Application">
        <QueryBuilder />
      </main>
    </ThemeProvider>
  );
}

export default App;