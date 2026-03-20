import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: 90 },
      { name: "R", level: 80 },
      { name: "SQL", level: 85 },
      { name: "Java", level: 70 },
      { name: "C/C++", level: 75 }
    ]
  },
  {
    title: "Data Science & AI",
    skills: [
      { name: "Data Analysis", level: 95 },
      { name: "Machine Learning Basics", level: 80 },
      { name: "Predictive Analytics", level: 75 },
      { name: "Statistical Modeling", level: 85 },
      { name: "Data Visualization", level: 90 }
    ]
  },
  {
    title: "Libraries & Databases",
    skills: [
      { name: "Pandas/NumPy", level: 90 },
      { name: "Matplotlib/Seaborn", level: 85 },
      { name: "Scikit-learn", level: 80 },
      { name: "TensorFlow & PyTorch (Learning)", level: 60 },
      { name: "MySQL & SQLite", level: 85 }
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Google Colab & Jupyter", level: 95 },
      { name: "Git & GitHub", level: 85 },
      { name: "Excel & Power BI", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Video Editing Tools", level: 85 }
    ]
  }
];

const SkillBar = ({ name, level }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-base font-medium text-gray-200">{name}</span>
        <span className="text-sm font-medium text-primary-400">{level}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-2.5 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 dark:from-primary-500 dark:to-primary-400 relative"
        >
          {/* Shimmer effect */}
          <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
        </motion.div>
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-[#0f172a]/50 relative z-10 overflow-hidden border-y border-slate-800/50">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.03),transparent_70%)] z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Technical Expertise
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-red-500 mx-auto rounded-full mb-8 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="glass p-8 md:p-10 rounded-2xl border border-slate-800/50 shadow-xl hover:shadow-2xl hover:border-slate-700/50 transition-all duration-300 group"
            >
              <h3 className="text-2xl font-bold text-white mb-8 border-b border-slate-800 pb-4 group-hover:text-primary-400 transition-colors">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <SkillBar key={sIdx} name={skill.name} level={skill.level} />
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
