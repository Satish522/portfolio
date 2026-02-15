import React from 'react';
import { Heart, Linkedin, Github, Mail, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-modern">
      <div className="container py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">
              <span className="text-primary">Satish</span>
              <span className="gradient-text">.</span>
            </h3>
            <p className="text-secondary mb-6 max-w-lg leading-relaxed">
              Senior Software Engineer with 12+ years of experience in building innovative digital solutions. 
              Passionate about technology and committed to delivering excellence in every project.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.linkedin.com/in/satish-subudhi-6b958551/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-glass rounded-lg border border-primary/20 text-secondary hover:text-accent-primary hover:border-accent-primary/30 transition-all duration-300 group"
              >
                <Linkedin size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a 
                href="https://github.com/Satish522" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-glass rounded-lg border border-primary/20 text-secondary hover:text-accent-primary hover:border-accent-primary/30 transition-all duration-300 group"
              >
                <Github size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a 
                href="mailto:satish.subudhi@email.com" 
                className="p-3 bg-glass rounded-lg border border-primary/20 text-secondary hover:text-accent-primary hover:border-accent-primary/30 transition-all duration-300 group"
              >
                <Mail size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-primary mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item, index) => (
                <li key={index}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    className="text-secondary hover:text-accent-primary transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-accent-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-primary mb-4">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-secondary">
                <Mail size={16} className="text-accent-primary" />
                <span className="text-sm">satish.subudhi@email.com</span>
              </div>
              <div className="flex items-center gap-3 text-secondary">
                <Linkedin size={16} className="text-accent-primary" />
                <span className="text-sm">LinkedIn Profile</span>
              </div>
              <div className="flex items-center gap-3 text-secondary">
                <Github size={16} className="text-accent-primary" />
                <span className="text-sm">GitHub Profile</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-primary/20 pt-8"
        >
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-secondary text-sm">
              <span>© {currentYear} Satish Subudhi. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Made with</span>
              <Heart className="w-4 h-4 text-accent-primary" />
              <span>and React</span>
            </div>
            
            <button
              onClick={scrollToTop}
              className="p-3 bg-glass rounded-lg border border-primary/20 text-secondary hover:text-accent-primary hover:border-accent-primary/30 transition-all duration-300 hover:scale-110"
              title="Scroll to top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
