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
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{name}</span>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{level}%</span>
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
    <section id="skills" className="py-20 bg-white dark:bg-slate-900/50 transition-colors duration-300 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Technical Expertise
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-primary-500 mx-auto rounded-full mb-8"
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
              className="bg-gray-50 dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-slate-700 pb-3">
                {category.title}
              </h3>
              <div className="space-y-4">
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
