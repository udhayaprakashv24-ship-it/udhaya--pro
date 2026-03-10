import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, BrainCircuit, Users } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const cards = [
    {
      title: "AI & Data Engineer",
      description: "Building scalable AI solutions and managing complex data pipelines.",
      icon: <Database className="w-8 h-8 text-primary-500" />
    },
    {
      title: "Python Developer",
      description: "Developing robust backends and data analysis tools using advanced Python and R.",
      icon: <Code className="w-8 h-8 text-primary-500" />
    },
    {
      title: "UI/UX & Video",
      description: "Designing intuitive user interfaces and editing videos with a strong focus on user experience.",
      icon: <Users className="w-8 h-8 text-primary-500" />
    },
    {
      title: "Business Analytics",
      description: "Extracting actionable insights from data to drive business intelligence and innovation.",
      icon: <BrainCircuit className="w-8 h-8 text-primary-500" />
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-slate-900 transition-colors duration-300 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="text-center mb-16">
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </motion.h2>
            <motion.div variants={itemVariants} className="w-20 h-1 bg-primary-500 mx-auto rounded-full mb-8"></motion.div>
            <motion.p variants={itemVariants} className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I am an enthusiastic <span className="font-semibold text-primary-600 dark:text-primary-400">AI & Data Analytics Engineer</span> with a passion for software development, 
              building intelligent systems, and finding data-driven solutions to complex problems. My career objective is to build a substantial career as an AI Engineer or Data Scientist, 
              leveraging my skills in Python, R, machine learning, and business intelligence. 
              Beyond coding, I have a strong interest in UI/UX design and video editing, bringing a creative touch to technical projects.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-xl transition-all hover:-translate-y-1 group"
              >
                <div className="w-16 h-16 rounded-xl bg-primary-50 dark:bg-slate-700/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{card.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-16 flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="bg-white dark:bg-slate-800 px-6 py-4 rounded-full shadow-sm border border-gray-100 dark:border-slate-700 flex items-center space-x-4">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Languages Spoken:</span>
              <div className="flex space-x-3 text-gray-900 dark:text-white font-semibold">
                <span>Telugu</span>
                <span className="text-gray-300 dark:text-slate-600">|</span>
                <span>Tamil</span>
                <span className="text-gray-300 dark:text-slate-600">|</span>
                <span>English</span>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
