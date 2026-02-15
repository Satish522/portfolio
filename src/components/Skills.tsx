import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cloud, Smartphone, Server, Shield } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: <Code className="w-8 h-8 text-blue-600" />,
      title: "Frontend Development",
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "JavaScript", level: 95 },
        { name: "HTML/CSS", level: 90 },
        { name: "Angular", level: 85 },
        { name: "Vue.js", level: 80 }
      ]
    },
    {
      icon: <Server className="w-8 h-8 text-green-600" />,
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Python", level: 85 },
        { name: "Java", level: 80 },
        { name: "C#", level: 75 },
        { name: "Go", level: 70 },
        { name: "PHP", level: 75 }
      ]
    },
    {
      icon: <Database className="w-8 h-8 text-purple-600" />,
      title: "Databases & ORMs",
      skills: [
        { name: "PostgreSQL", level: 90 },
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 85 },
        { name: "Redis", level: 80 },
        { name: "Prisma", level: 85 },
        { name: "Sequelize", level: 80 }
      ]
    },
    {
      icon: <Cloud className="w-8 h-8 text-orange-600" />,
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 90 },
        { name: "Docker", level: 85 },
        { name: "Kubernetes", level: 80 },
        { name: "CI/CD", level: 85 },
        { name: "Terraform", level: 75 },
        { name: "Jenkins", level: 80 }
      ]
    },
    {
      icon: <Smartphone className="w-8 h-8 text-pink-600" />,
      title: "Mobile & Tools",
      skills: [
        { name: "React Native", level: 80 },
        { name: "Git", level: 95 },
        { name: "VS Code", level: 90 },
        { name: "Postman", level: 85 },
        { name: "Figma", level: 70 },
        { name: "Jira", level: 85 }
      ]
    },
    {
      icon: <Shield className="w-8 h-8 text-red-600" />,
      title: "Testing & Security",
      skills: [
        { name: "Jest", level: 85 },
        { name: "Cypress", level: 80 },
        { name: "OAuth", level: 85 },
        { name: "JWT", level: 90 },
        { name: "Penetration Testing", level: 70 },
        { name: "Security Best Practices", level: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Over 12 years of experience has equipped me with a comprehensive skill set across the full technology stack.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center space-x-3 mb-6">
                {category.icon}
                <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
