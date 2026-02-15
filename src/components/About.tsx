import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, Target, Heart, Code, Zap, FolderOpen, ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <User className="w-8 h-8 text-accent-primary" />,
      title: "12+ Years Experience",
      description: "Extensive experience in software development across multiple domains and technologies",
      color: "from-blue-500/20 to-blue-600/20"
    },
    {
      icon: <Award className="w-8 h-8 text-accent-primary" />,
      title: "Technical Leadership",
      description: "Led development teams and delivered complex projects on time and budget",
      color: "from-purple-500/20 to-purple-600/20"
    },
    {
      icon: <Target className="w-8 h-8 text-accent-primary" />,
      title: "Problem Solver",
      description: "Specialized in solving complex technical challenges and optimizing system performance",
      color: "from-green-500/20 to-green-600/20"
    },
    {
      icon: <Heart className="w-8 h-8 text-accent-primary" />,
      title: "Passion for Innovation",
      description: "Always exploring new technologies and best practices to deliver cutting-edge solutions",
      color: "from-pink-500/20 to-pink-600/20"
    }
  ];

  const stats = [
    { number: "12+", label: "Years Experience", icon: <Code size={20} /> },
    { number: "50+", label: "Projects Delivered", icon: <FolderOpen size={20} /> },
    { number: "15+", label: "Technologies Mastered", icon: <Zap size={20} /> },
    { number: "100%", label: "Client Satisfaction", icon: <Heart size={20} /> }
  ];

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-glass px-4 py-2 rounded-full border border-primary/20 mb-6"
          >
            <User size={16} className="text-accent-primary" />
            <span className="text-sm font-medium text-primary">About Me</span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-primary mb-6">
            Crafting Digital <span className="gradient-text">Excellence</span>
          </h2>
          
          <p className="text-xl text-secondary max-w-3xl mx-auto leading-relaxed">
            I'm a passionate software engineer with over a decade of experience in the tech industry. 
            My journey has been filled with exciting challenges, innovative projects, and continuous learning.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
              className="card text-center hover:scale-105 transition-transform duration-300"
            >
              <div className="w-12 h-12 bg-accent-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-accent-primary">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-sm text-secondary">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-primary mb-6">My Journey</h3>
              <div className="space-y-4 text-secondary leading-relaxed">
                <p>
                  Starting my career as a junior developer, I've grown into a senior engineer who loves mentoring 
                  others and contributing to architectural decisions. I've worked across various industries including 
                  fintech, healthcare, and e-commerce.
                </p>
                <p>
                  My expertise spans both frontend and backend development, with a particular focus on React, Node.js, 
                  and cloud technologies. I believe in writing clean, maintainable code and creating exceptional user experiences.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
                  or sharing knowledge with the developer community.
                </p>
              </div>
            </div>

            {/* Skills Preview */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-primary">Core Competencies</h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'TypeScript', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL', 'GraphQL'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="px-3 py-1 bg-accent-primary/10 text-accent-primary rounded-full text-sm font-medium border border-accent-primary/20"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Content - Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
                className="card hover:scale-105 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      {highlight.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary mb-2 group-hover:text-accent-primary transition-colors duration-300">
                      {highlight.title}
                    </h4>
                    <p className="text-secondary text-sm leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-primary mb-4">Ready to Build Something Amazing?</h3>
            <p className="text-secondary mb-6">
              Let's collaborate on your next project and bring your ideas to life with cutting-edge technology.
            </p>
            <button className="btn-primary">
              Let's Talk
              <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
