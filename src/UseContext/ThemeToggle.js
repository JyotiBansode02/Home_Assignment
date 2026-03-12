import { useTheme } from './ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ padding: '10px' }}>
      <p>Current Theme: <strong>{theme.toUpperCase()}</strong></p>
      <button onClick={() => toggleTheme('light')}>☀️ Light Mode</button>
      <button onClick={() => toggleTheme('dark')} style={{ marginLeft: '10px' }}>🌙 Dark Mode</button>
    </div>
  );
};

export default ThemeToggle;
