import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-24 bg-[#0f172a]/50 relative z-10 overflow-hidden border-y border-slate-800/50">
      {/* Decorative background element */}
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_90%_80%,rgba(239,68,68,0.03),transparent_60%)] z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Education & Certifications
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-red-500 mx-auto rounded-full mb-8 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12">
          {/* Education timeline */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center mb-10">
              <div className="bg-red-500/10 p-3 rounded-xl mr-5">
                <GraduationCap className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-3xl font-bold text-white">Education</h3>
            </div>
            
            <div className="relative pl-10 border-l-2 border-slate-800 ml-5 space-y-12">
              <div className="relative">
                <div className="absolute -left-[51px] bg-slate-900 p-1.5 rounded-full border-2 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                  <div className="w-3.5 h-3.5 bg-red-500 rounded-full"></div>
                </div>
                <div className="glass p-8 rounded-2xl border border-slate-800/50 shadow-xl relative group hover:border-primary-500/30 transition-colors duration-500">
                  <span className="absolute top-8 right-8 text-sm font-bold text-primary-400 bg-primary-900/30 px-4 py-1.5 rounded-full border border-primary-500/20">
                    Current
                  </span>
                  <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
                    B.Tech – Artificial Intelligence and Data Science
                  </h4>
                  <p className="text-xl font-medium text-gray-200 mb-2">
                    Er. Perumal Manimekalai College Of Engineering
                  </p>
                  <p className="text-gray-400 text-sm mb-6 flex items-center">
                    Koneripalli, Hosur, Tamil Nadu, India
                  </p>
                  <div className="pt-6 border-t border-slate-800">
                    <p className="text-base font-bold text-white mb-4 flex items-center">
                      <BookOpen className="w-5 h-5 mr-3 text-primary-500" />
                      Relevant Coursework:
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {["Data Analytics", "Statistics", "Programming", "Data Visualization", "Business Intelligence"].map((course, i) => (
                        <span key={i} className="px-3.5 py-1.5 bg-slate-800/50 text-gray-300 text-sm rounded-lg border border-slate-700/50">
                          {course}
                        </span>
                      ))}
                    </div>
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
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-16"
          >
            {/* Certifications */}
            <div>
              <div className="flex items-center mb-10">
                <div className="bg-red-500/10 p-3 rounded-xl mr-5">
                  <Award className="w-8 h-8 text-red-400" />
                </div>
                <h3 className="text-3xl font-bold text-white">Certifications</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-5">
                {[
                  { title: "Google Education Certification", org: "Google", tag: null },
                  { title: "Python for Data Science", org: "IBM / Coursera", tag: "Learning" },
                  { title: "Business Analytics Fundamentals", org: "Foundational Certification", tag: null }
                ].map((cert, idx) => (
                  <div key={idx} className="glass flex items-start p-5 rounded-2xl border border-slate-800/50 hover:border-primary-500/30 hover:shadow-2xl transition-all duration-300 group">
                    <div className="bg-slate-800/80 p-4 rounded-xl mr-5 text-primary-400 group-hover:bg-primary-500/10 group-hover:scale-110 transition-all">
                      <Award className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-white mb-1 group-hover:text-primary-400 transition-colors">{cert.title}</h4>
                      <p className="text-base text-gray-400">{cert.org}</p>
                      {cert.tag && (
                         <span className="inline-block mt-3 px-3 py-1 bg-red-900/30 text-red-400 text-xs font-bold rounded-full border border-red-500/20">
                           {cert.tag}
                         </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Values */}
            <div className="h-full">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden h-full border border-slate-700/50 group hover:shadow-red-500/10 transition-all duration-500">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-red-500/10 rounded-full blur-3xl group-hover:bg-red-500/20 transition-all duration-700"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-red-500/5 rounded-full blur-3xl"></div>
                
                <h3 className="text-2xl font-bold mb-8 relative z-10 text-white border-b border-white/10 pb-5">Professional Values</h3>
                <div className="flex flex-wrap gap-4 relative z-10">
                  {["Continuous Learning", "Innovation", "Data-Driven Thinking", "Teamwork", "Problem Solving"].map((value, i) => (
                    <span key={i} className="px-5 py-2.5 bg-white/5 hover:bg-white/10 transition-all rounded-full text-sm font-semibold backdrop-blur-md border border-white/10 hover:border-primary-500/30 hover:text-primary-400">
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
