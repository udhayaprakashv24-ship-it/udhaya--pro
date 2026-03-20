import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, BrainCircuit, Users } from 'lucide-react';
import ProfileCard from '../ui/ProfileCard';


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
    <section id="about" className="py-24 bg-[#0f172a] relative z-10 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(239,68,68,0.05),transparent_50%)] z-0 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
            <motion.div variants={itemVariants} className="lg:w-1/3 w-full">
              <ProfileCard />
            </motion.div>
            
            <div className="lg:w-2/3 w-full text-center lg:text-left">
              <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold text-white mb-4 lg:text-left text-center">
                About Me
              </motion.h2>
              <motion.div variants={itemVariants} className="w-20 h-1.5 bg-red-500 rounded-full mb-8 shadow-[0_0_15px_rgba(239,68,68,0.5)] lg:mx-0 mx-auto"></motion.div>
              <motion.p variants={itemVariants} className="max-w-3xl lg:max-w-none text-lg text-gray-300 leading-relaxed font-light lg:text-left text-center">
                I am an enthusiastic <span className="font-semibold text-primary-400">AI & Data Analytics Engineer</span> with a passion for software development, 
                building intelligent systems, and finding data-driven solutions to complex problems. My career objective is to build a substantial career as an AI Engineer or Data Scientist, 
                leveraging my skills in Python, R, machine learning, and business intelligence. 
                Beyond coding, I have a strong interest in UI/UX design and video editing, bringing a creative touch to technical projects.
              </motion.p>
            </div>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-slate-800/50"
              >
                <div className="w-16 h-16 rounded-xl bg-slate-800/50 flex items-center justify-center mb-6 group-hover:bg-primary-500/10 group-hover:scale-110 transition-all duration-300">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{card.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-20 flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="glass px-8 py-5 rounded-full flex items-center space-x-6 border border-slate-800/50">
              <span className="text-gray-400 font-medium">Languages Spoken:</span>
              <div className="flex space-x-4 text-white font-semibold">
                <span className="hover:text-primary-400 transition-colors">Telugu</span>
                <span className="text-slate-700">|</span>
                <span className="hover:text-primary-400 transition-colors">Tamil</span>
                <span className="text-slate-700">|</span>
                <span className="hover:text-primary-400 transition-colors">English</span>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
