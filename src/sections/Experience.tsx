import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { experiences } from '../data/experience';
import { HiChevronDown, HiChevronUp } from 'react-icons/hi';

const Experience: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-gray-400">현업 경력</p>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, expIndex) => (
            <motion.div
              key={expIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: expIndex * 0.1 }}
              className="bg-dark-card rounded-lg p-6 shadow-xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.company}</h3>
                  <p className="text-lg text-gray-300 mb-1">{exp.position}</p>
                  <p className="text-sm text-gray-400">{exp.period}</p>
                </div>
                <button
                  onClick={() => setExpandedIndex(expandedIndex === expIndex ? null : expIndex)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {expandedIndex === expIndex ? (
                    <HiChevronUp className="text-2xl" />
                  ) : (
                    <HiChevronDown className="text-2xl" />
                  )}
                </button>
              </div>

              <p className="text-gray-300 mb-4">{exp.description}</p>

              <AnimatePresence>
                {expandedIndex === expIndex && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 space-y-6 border-t border-gray-700">
                      {exp.projects.map((project, projIndex) => (
                        <motion.div
                          key={projIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: projIndex * 0.1 }}
                          className="bg-dark-surface rounded-lg p-4"
                        >
                          <h4 className="text-xl font-semibold text-white mb-2">
                            {project.title}
                          </h4>
                          <p className="text-gray-300 mb-3">{project.description}</p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {project.technologies.map((tech, techIndex) => (
                              <span
                                key={techIndex}
                                className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          {project.achievements && (
                            <ul className="list-disc list-inside text-gray-400 space-y-1">
                              {project.achievements.map((achievement, achIndex) => (
                                <li key={achIndex}>{achievement}</li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
