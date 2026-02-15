import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';

const ThemeShowcase: React.FC = () => {
  const { theme } = useTheme();

  const themeInfo = {
    light: {
      name: 'Modern Light',
      description: 'Clean, professional design with excellent readability and modern aesthetics',
      colors: ['#ffffff', '#f8fafc', '#3b82f6', '#0f172a']
    },
    dark: {
      name: 'Modern Dark',
      description: 'Sleek dark interface with blue accents, perfect for night-time use',
      colors: ['#0f172a', '#1e293b', '#60a5fa', '#f8fafc']
    },
    gradient: {
      name: 'Gradient Theme',
      description: 'Vibrant gradient-based design with purple and pink accents',
      colors: ['#f8fafc', '#f1f5f9', '#7c3aed', '#1e293b']
    }
  };

  const currentTheme = themeInfo[theme];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-4 right-4 glass-card p-4 shadow-xl max-w-xs z-40 border border-primary/20"
    >
      <div className="text-center mb-3">
        <h4 className="text-sm font-semibold text-primary mb-1">Current Theme</h4>
        <p className="text-xs text-secondary font-medium">{currentTheme.name}</p>
      </div>
      
      <div className="space-y-3">
        <div className="text-xs text-tertiary leading-relaxed">{currentTheme.description}</div>
        
        <div className="flex justify-center space-x-2">
          {currentTheme.colors.map((color, index) => (
            <div
              key={index}
              className="w-4 h-4 rounded-full border-2 border-primary/30 shadow-sm"
              style={{ backgroundColor: color }}
              title={`Color ${index + 1}: ${color}`}
            />
          ))}
        </div>
        
        <div className="text-xs text-tertiary text-center bg-accent/10 p-2 rounded-lg">
          Click the theme toggle in the header to switch themes
        </div>
      </div>
    </motion.div>
  );
};

export default ThemeShowcase;
