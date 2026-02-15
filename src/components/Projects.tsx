import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution built with React, Node.js, and PostgreSQL. Features include user authentication, product management, payment integration, and admin dashboard.",
      image: "https://via.placeholder.com/400x250/3B82F6/FFFFFF?text=E-Commerce+Platform",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      github: "https://github.com",
      live: "https://example.com",
      featured: true
    },
    {
      title: "Healthcare Management System",
      description: "Comprehensive healthcare platform for patient management, appointment scheduling, and medical records. Built with Angular, Python, and MongoDB.",
      image: "https://via.placeholder.com/400x250/10B981/FFFFFF?text=Healthcare+System",
      technologies: ["Angular", "Python", "MongoDB", "Docker", "Kubernetes"],
      github: "https://github.com",
      live: "https://example.com",
      featured: true
    },
    {
      title: "Real-time Chat Application",
      description: "Modern chat application with real-time messaging, file sharing, and video calls. Built using React, Socket.io, and WebRTC technologies.",
      image: "https://via.placeholder.com/400x250/8B5CF6/FFFFFF?text=Chat+App",
      technologies: ["React", "Socket.io", "WebRTC", "Node.js", "Redis"],
      github: "https://github.com",
      live: "https://example.com",
      featured: false
    },
    {
      title: "Task Management Tool",
      description: "Collaborative project management tool with real-time updates, task tracking, and team collaboration features.",
      image: "https://via.placeholder.com/400x250/F59E0B/FFFFFF?text=Task+Manager",
      technologies: ["Vue.js", "Node.js", "PostgreSQL", "WebSockets", "AWS"],
      github: "https://github.com",
      live: "https://example.com",
      featured: false
    },
    {
      title: "Financial Analytics Dashboard",
      description: "Interactive dashboard for financial data visualization and analysis. Built with React, D3.js, and Python backend.",
      image: "https://via.placeholder.com/400x250/EF4444/FFFFFF?text=Analytics+Dashboard",
      technologies: ["React", "D3.js", "Python", "FastAPI", "PostgreSQL"],
      github: "https://github.com",
      live: "https://example.com",
      featured: false
    },
    {
      title: "Mobile Fitness App",
      description: "Cross-platform mobile application for fitness tracking and workout planning. Built with React Native and Firebase.",
      image: "https://via.placeholder.com/400x250/06B6D4/FFFFFF?text=Fitness+App",
      technologies: ["React Native", "Firebase", "Redux", "TypeScript", "Expo"],
      github: "https://github.com",
      live: "https://example.com",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Here are some of the key projects I've worked on throughout my career, showcasing my skills and expertise.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200 ${
                project.featured ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              {project.featured && (
                <div className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 text-center">
                  Featured Project
                </div>
              )}
              
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                  >
                    <Github size={18} />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors duration-200"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm">Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
