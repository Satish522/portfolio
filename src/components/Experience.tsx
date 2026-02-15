import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      company: "Capgemini Service India Pvt. Ltd.",
      position: "Manager",
      duration: "2025 - Present",
      location: "Bangalore, India ",
      description: "Leading development of cloud-native applications using React, Node.js, and AWS. Mentoring junior developers and contributing to architectural decisions.",
      technologies: ["React", "Node.js", "AWS", "TypeScript", "Docker", "Kubernetes"]
    },
    {
      company: "InnovateTech",
      position: "Full-Stack Developer",
      duration: "2018 - 2021",
      location: "New York, NY",
      description: "Developed and maintained multiple web applications. Collaborated with cross-functional teams to deliver high-quality software solutions.",
      technologies: ["React", "Angular", "Python", "PostgreSQL", "Redis", "Jenkins"]
    },
    {
      company: "Digital Dynamics",
      position: "Software Developer",
      duration: "2015 - 2018",
      location: "Austin, TX",
      description: "Built responsive web applications and RESTful APIs. Participated in code reviews and contributed to team best practices.",
      technologies: ["JavaScript", "Python", "Django", "MySQL", "Git", "Agile"]
    },
    {
      company: "Startup Ventures",
      position: "Junior Developer",
      duration: "2012 - 2015",
      location: "Seattle, WA",
      description: "Started my career developing web applications and learning modern development practices. Contributed to various projects across the stack.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "jQuery"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Experience</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My career journey spans over 12 years, working with diverse teams and technologies across various industries.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center space-x-3 mb-4 md:mb-0">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Briefcase className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-lg font-medium text-blue-600">{exp.company}</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 mb-4 leading-relaxed">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
