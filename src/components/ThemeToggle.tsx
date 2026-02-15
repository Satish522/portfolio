import React from 'react';
import { Sun, Moon, Palette } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun size={22} />;
      case 'dark':
        return <Moon size={22} />;
      case 'gradient':
        return <Palette size={22} />;
      default:
        return <Sun size={22} />;
    }
  };

  const getThemeName = () => {
    switch (theme) {
      case 'light':
        return 'Light';
      case 'dark':
        return 'Dark';
      case 'gradient':
        return 'Gradient';
      default:
        return 'Light';
    }
  };

  const getNextTheme = () => {
    const themes = ['light', 'dark', 'gradient'] as const;
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    return themes[nextIndex];
  };

  const handleThemeChange = () => {
    const nextTheme = getNextTheme();
    setTheme(nextTheme);
  };

  return (
    <button
      onClick={handleThemeChange}
      className="theme-toggle flex items-center gap-3 px-6 py-3 bg-accent-primary/10 hover:bg-accent-primary/20 border border-accent-primary/20 hover:border-accent-primary/30 text-accent-primary hover:text-accent-primary font-medium rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
      title={`Current theme: ${getThemeName()}. Click to switch to ${getNextTheme()} theme.`}
      aria-label={`Switch to ${getNextTheme()} theme`}
    >
      {getThemeIcon()}
      <span className="hidden sm:inline text-base font-semibold">{getThemeName()}</span>
    </button>
  );
};

export default ThemeToggle;
