import React from 'react';
import { ThemeProvider, useTheme } from './ThemeContext';
import ThemeToggle from './ThemeToggle';

const ThemedContent = () => {
  const { theme } = useTheme();

  // Define styles based on context
  const appStyles = {
    backgroundColor: theme === 'light' ? '#ffffff' : '#333333',
    color: theme === 'light' ? '#000000' : '#ffffff',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={appStyles}>
      <h1>Hello, Welcome to the {theme} theme!</h1>
      <ThemeToggle />
    </div>
  );
};

function Contextp() {
  return (
    <ThemeProvider>
      <ThemedContent />
    </ThemeProvider>
  );
}

export default Contextp;
