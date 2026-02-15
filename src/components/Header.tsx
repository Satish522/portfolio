import React, { useState } from 'react';
import { X, Menu, Home, User, Briefcase, Code, FolderOpen, MessageCircle } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home', icon: <Home size={20} /> },
    { name: 'About', href: '#about', icon: <User size={20} /> },
    { name: 'Experience', href: '#experience', icon: <Briefcase size={20} /> },
    { name: 'Skills', href: '#skills', icon: <Code size={20} /> },
    { name: 'Projects', href: '#projects', icon: <FolderOpen size={20} /> },
    { name: 'Contact', href: '#contact', icon: <MessageCircle size={20} /> },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full nav-glass z-50">
      <div className="container">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <h1 className="text-2xl font-bold">
              <span className="text-primary">Satish</span>
              <span className="gradient-text">.</span>
            </h1>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <div className="flex items-center space-x-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.href)}
                  className="flex items-center gap-3 px-6 py-3 text-base font-medium text-secondary hover:text-accent-primary hover:bg-accent-primary/10 rounded-xl transition-all duration-300 group border border-transparent hover:border-accent-primary/20"
                >
                  {item.icon}
                  <span className="group-hover:translate-x-0.5 transition-transform">{item.name}</span>
                </motion.button>
              ))}
            </div>
          </nav>

          {/* Theme Toggle and Mobile menu button */}
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <ThemeToggle />
            </motion.div>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 text-secondary hover:text-accent-primary hover:bg-accent-primary/10 rounded-xl transition-all duration-300 border border-transparent hover:border-accent-primary/20"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-primary/20 bg-primary/95 backdrop-blur-lg"
          >
            <div className="py-6 space-y-4">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.href)}
                  className="mobile-nav-button w-full text-left group"
                >
                  <div className="icon-container">
                    {item.icon}
                  </div>
                  <span className="text">{item.name}</span>
                  <div className="indicator" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;
