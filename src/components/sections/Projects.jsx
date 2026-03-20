import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Tag } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: "Data Analysis and Visualization",
    category: "Data Analytics",
    description: "Data preprocessing, statistical summary, and visual analytics using Python. Handled large datasets to extract meaningful business metrics.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    github: "https://github.com/udhayaprakashv24-ship-it",
    live: "#"
  },
  {
    id: 2,
    title: "Business Analytics Experiment",
    category: "Data Analytics",
    description: "Conducted data exploration and dashboard visualization to deliver predictive insights for business strategies.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    tech: ["Python", "Power BI", "SQL", "Excel"],
    github: "https://github.com/udhayaprakashv24-ship-it",
    live: "#"
  },
  {
    id: 3,
    title: "Palindrome Number Checker",
    category: "R",
    description: "Simple program implemented in R to check for palindrome numbers, demonstrating understanding of logic and R syntax.",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=600&q=80",
    tech: ["R", "RStudio"],
    github: "https://github.com/udhayaprakashv24-ship-it",
    live: "#"
  },
  {
    id: 4,
    title: "Machine Learning Predictor",
    category: "Python",
    description: "Developed a predictive model using Scikit-learn to forecast outcomes based on historical data.",
    image: "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=600&q=80",
    tech: ["Python", "Scikit-learn", "NumPy"],
    github: "https://github.com/udhayaprakashv24-ship-it",
    live: "#"
  }
];

const categories = ["All", "Python", "R", "Data Analytics"];

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-24 bg-[#0f172a] relative z-10 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(239,68,68,0.05),transparent_50%)] z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-red-500 mx-auto rounded-full mb-8 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
          ></motion.div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-8 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                filter === category
                  ? "bg-red-600 text-white border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] scale-105"
                  : "bg-slate-800/50 text-gray-400 border-slate-700 hover:bg-slate-700 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Gallery */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="glass rounded-2xl overflow-hidden group hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 border border-slate-800/50"
              >
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-6 right-6 z-20">
                    <span className="px-4 py-1.5 bg-slate-900/90 text-primary-400 text-xs font-bold rounded-full backdrop-blur-md border border-slate-700 flex items-center shadow-lg">
                      <Tag className="w-3.5 h-3.5 mr-1.5" />
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-8 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2.5 mb-10">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-3.5 py-1.5 bg-slate-800/80 text-gray-300 text-xs font-medium rounded-lg border border-slate-700/50 group-hover:border-primary-500/30 transition-colors">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-6 border-t border-slate-800 pt-8">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-sm font-semibold text-gray-300 hover:text-primary-400 transition-all group/link"
                    >
                      <Github className="w-5 h-5 mr-2.5 group-hover/link:scale-110 transition-transform" />
                      Code
                    </a>
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-sm font-semibold text-gray-300 hover:text-primary-400 transition-all group/link"
                    >
                      <ExternalLink className="w-5 h-5 mr-2.5 group-hover/link:scale-110 transition-transform" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* GitHub Highlight */}
        <div className="mt-24 flex justify-center">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/udhayaprakashv24-ship-it" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-4.5 bg-white text-slate-900 rounded-xl hover:bg-gray-100 transition-all shadow-[0_10px_30px_rgba(255,255,255,0.1)] font-bold text-lg"
          >
            <Github className="w-6 h-6 mr-3" />
            View all repositories on GitHub
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
