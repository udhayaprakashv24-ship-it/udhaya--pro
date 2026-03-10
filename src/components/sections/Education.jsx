import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white dark:bg-slate-900/50 transition-colors duration-300 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Education & Certifications
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-primary-500 mx-auto rounded-full mb-8"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          {/* Education timeline */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-8">
              <GraduationCap className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h3>
            </div>
            
            <div className="relative pl-8 border-l-2 border-primary-200 dark:border-slate-700 ml-4 space-y-12">
              <div className="relative">
                <div className="absolute -left-[41px] bg-white dark:bg-slate-900 p-1 rounded-full border-2 border-primary-500">
                  <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                </div>
                <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm relative">
                  <span className="absolute top-6 right-6 text-sm font-semibold text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/30 px-3 py-1 rounded-full">
                    Current
                  </span>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    B.Tech – Artificial Intelligence and Data Science
                  </h4>
                  <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Er. Perumal Manimekalai College Of Engineering
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                    Koneripalli, Hosur-635109, Tamil Nadu, India
                  </p>
                  <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                      <BookOpen className="w-4 h-4 mr-2 text-primary-500" />
                      Relevant Coursework:
                    </p>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1 pl-6 list-disc marker:text-primary-400">
                      <li>Data Analytics</li>
                      <li>Statistics</li>
                      <li>Programming</li>
                      <li>Data Visualization</li>
                      <li>Business Intelligence</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications and Values */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col space-y-12"
          >
            {/* Certifications */}
            <div>
              <div className="flex items-center mb-8 ml-4">
                <Award className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-4" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Certifications</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-4 ml-4">
                <div className="flex items-start p-4 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                  <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-lg mr-4 text-primary-600 dark:text-primary-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">Google Education Certification</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Google</p>
                  </div>
                </div>
                
                <div className="flex items-start p-4 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                  <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-lg mr-4 text-primary-600 dark:text-primary-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">Python for Data Science</h4>
                    <span className="inline-block mt-2 px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-semibold rounded">Learning</span>
                  </div>
                </div>

                <div className="flex items-start p-4 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                  <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-lg mr-4 text-primary-600 dark:text-primary-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">Business Analytics Fundamentals</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Foundational Certification</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Values */}
            <div>
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden h-full ml-4">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-primary-400/20 rounded-full blur-xl"></div>
                
                <h3 className="text-xl font-bold mb-6 relative z-10 text-white border-b border-primary-500/30 pb-4">Professional Values</h3>
                <div className="flex flex-wrap gap-2 relative z-10">
                  {["Continuous Learning", "Innovation", "Data-Driven Thinking", "Teamwork", "Problem Solving"].map((value, i) => (
                    <span key={i} className="px-4 py-2 bg-white/10 hover:bg-white/20 transition-colors rounded-full text-sm font-medium backdrop-blur-sm border border-white/10">
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
