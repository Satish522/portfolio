import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, Linkedin, Github, ArrowRight, Sparkles, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="hero-section relative overflow-hidden">
      {/* Background Pattern - static */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/20 via-transparent to-accent-secondary/20" />
      
      {/* Static decorative orbs - no animation */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent-primary/10 rounded-full blur-xl pointer-events-none" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-accent-secondary/10 rounded-full blur-xl pointer-events-none" />
      
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 bg-glass px-4 py-2 rounded-full border border-primary/20"
            >
              <Sparkles size={16} className="text-accent-primary" />
              <span className="text-sm font-medium text-primary">Available for opportunities</span>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-5xl lg:text-7xl font-bold leading-tight"
              >
                <span className="text-primary">Hi, I'm </span>
                <span className="gradient-text">Satish</span>
              </motion.h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-2xl lg:text-3xl font-semibold text-secondary"
              >
                Senior Software Engineer
              </motion.h2>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="text-lg text-tertiary leading-relaxed max-w-lg"
            >
              Crafting digital experiences with 12+ years of expertise in modern web technologies, 
              cloud solutions, and innovative software architecture.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="btn-primary group flex items-center gap-2">
                <Download size={20} />
                Download Resume
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="btn-secondary group flex items-center gap-2">
                <Mail size={20} />
                Get In Touch
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex items-center gap-6"
            >
              <span className="text-sm text-tertiary">Follow me:</span>
              <div className="flex gap-4">
                <a 
                  href="https://www.linkedin.com/in/satish-subudhi-6b958551/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-glass rounded-lg border border-primary/20 text-tertiary hover:text-accent-primary hover:border-accent-primary/30 transition-all duration-300"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="https://github.com/Satish522" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-glass rounded-lg border border-primary/20 text-tertiary hover:text-accent-primary hover:border-accent-primary/30 transition-all duration-300"
                >
                  <Github size={20} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Static layout, no overlapping */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex flex-col items-center justify-center gap-4 py-8"
          >
            {/* Main Card with profile photo - compact */}
            <div className="glass-card p-5 max-w-xs text-center w-full">
              <div className="w-16 h-20 mx-auto mb-4 rounded overflow-hidden border-2 border-accent-primary/20 shadow-md flex-shrink-0">
                <img
                  src={`${process.env.PUBLIC_URL}/favicon.png`}
                  alt="Satish"
                  width={100}
                  height={120}
                  className="rounded-lg object-cover object-top"
                />
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">Backend Developer</h3>
              <p className="text-tertiary text-xs leading-relaxed">
                Specializing in Java, Spring Boot, Microservices, Kafka and cloud based solutions with a focus on 
                scalable architecture and exceptional user experiences.
              </p>
            </div>

            {/* Stats - static row, no overlap */}
            <div className="flex flex-wrap justify-center gap-3 w-full max-w-xs">
              <div className="glass-card p-3 text-center flex-1 min-w-[90px]">
                <div className="text-xl font-bold text-accent-primary">13+</div>
                <div className="text-xs text-tertiary">Years Experience</div>
              </div>
              <div className="glass-card p-3 text-center flex-1 min-w-[90px]">
                <div className="text-xl font-bold text-accent-secondary">20+</div>
                <div className="text-xs text-tertiary">Projects Delivered</div>
              </div>
            </div>

            {/* Tech Stack - static */}
            <div className="flex items-center gap-2 bg-glass px-3 py-2 rounded-full border border-primary/20">
              <Zap size={16} className="text-accent-primary" />
              <span className="text-xs font-medium text-primary">Modern Tech Stack</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - static */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent-primary rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
