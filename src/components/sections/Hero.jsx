import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import Lightning from '../ui/Lightning';
import BlurText from '../ui/BlurText';

const Hero = ({ isDarkMode }) => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with Lightning Effect */}
      <div className="absolute inset-0 z-0">
        <Lightning 
          hue={isDarkMode ? 220 : 210} 
          xOffset={0} 
          speed={0.8} 
          intensity={isDarkMode ? 1.2 : 0.6} 
          size={0.8} 
        />
        {/* Overlay gradient to ensure text readability */}
        <div className={`absolute inset-0 ${isDarkMode ? 'bg-slate-900/60' : 'bg-white/70'} bg-gradient-to-b from-transparent to-bg-color`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary-100/50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium backdrop-blur-sm border border-primary-200/50 dark:border-primary-800/50"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
          </span>
          <span>Available for New Opportunities</span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          <span className="block text-gray-900 dark:text-white mb-2">Hello, I'm</span>
          <BlurText
            text="Udhaya Prakash V"
            delay={100}
            animateBy="words"
            direction="top"
            className="text-primary-600 dark:text-primary-400 drop-shadow-sm"
          />
        </h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-4 max-w-2xl text-xl text-gray-600 dark:text-gray-300 mb-10 mx-auto"
        >
          AI & Data Analytics Engineer | Python Developer | UI/UX Design | Video Editor | Business Analytics Enthusiast
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center"
        >
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 md:text-lg transition-all shadow-lg hover:shadow-primary-500/30"
          >
            View Projects
            <ArrowRight className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
          </a>
          
          <a
            href="/resume.pdf" // Placeholder for actual resume URL
            download
            className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 dark:border-slate-700 text-base font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-gray-50 dark:hover:bg-slate-700 md:text-lg transition-all"
          >
            Download Resume
            <Download className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 hidden md:flex flex-col items-center"
      >
        <span className="text-sm text-gray-400 dark:text-gray-500 mb-2 font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-400 to-transparent dark:from-gray-500"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
