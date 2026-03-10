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
    <section id="projects" className="py-20 bg-gray-50 dark:bg-slate-900 transition-colors duration-300 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-primary-500 mx-auto rounded-full mb-8"
          ></motion.div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-primary-600 text-white shadow-md"
                  : "bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Gallery */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-700 group hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-60 overflow-hidden">
                  <div className="absolute inset-0 bg-primary-900/20 group-hover:bg-transparent transition-all z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 z-20">
                    <span className="px-3 py-1 bg-white/90 dark:bg-slate-900/90 text-primary-600 dark:text-primary-400 text-xs font-bold rounded-full backdrop-blur-sm shadow-sm flex items-center">
                      <Tag className="w-3 h-3 mr-1" />
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-4 border-t border-gray-100 dark:border-slate-700 pt-6">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      <Github className="w-5 h-5 mr-2" />
                      Code
                    </a>
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* GitHub Highlight */}
        <div className="mt-20 flex justify-center">
          <a 
            href="https://github.com/udhayaprakashv24-ship-it" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-lg font-medium text-lg"
          >
            <Github className="w-6 h-6 mr-3" />
            View all repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
