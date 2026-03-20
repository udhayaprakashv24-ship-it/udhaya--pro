import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Mail, Linkedin, Github } from 'lucide-react';
import profileImg from '../../assets/profile-photo.jpg';

const ProfileCard = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <motion.div
        whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(239, 68, 68, 0.25)" }}
        className="relative w-full max-w-sm glass rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl transition-all duration-300"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-500/10 blur-3xl -z-10"></div>

        {/* Card Header/Photo Section */}
        <div className="p-8 flex flex-col items-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-primary-500/30 animate-[ping_3s_infinite]"></div>
            <div className="relative w-40 h-40 rounded-full border-4 border-slate-900 shadow-2xl overflow-hidden">
              <img 
                src={profileImg} 
                alt="Udhaya Prakash" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
            {/* Online Status Badge */}
            <div className="absolute bottom-2 right-4 w-5 h-5 bg-green-500 rounded-full border-4 border-slate-900 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
          </div>

          <div className="text-center space-y-2">
            <h3 className="text-3xl font-extrabold text-white tracking-tight">Udhaya Prakash</h3>
            <p className="text-primary-400 font-semibold text-lg">AI & Data Engineer</p>
          </div>
          
          <div className="flex gap-4 mt-6">
            <button className="p-2.5 rounded-full bg-slate-800/50 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300">
              <Mail className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-full bg-slate-800/50 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300">
              <Linkedin className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-full bg-slate-800/50 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300">
              <Github className="w-5 h-5" />
            </button>
          </div>

          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-8 flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-primary-600 to-red-600 hover:from-primary-500 hover:to-red-500 text-white font-bold text-sm transition-all duration-300 shadow-lg shadow-primary-500/20 group"
          >
            {isExpanded ? "Show Less" : "Learn More"}
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            ) : (
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            )}
          </button>
        </div>

        {/* Expandable Section */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden bg-slate-950/50 backdrop-blur-md border-t border-white/5"
            >
              <div className="p-8 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500"></div>
                    <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.2em]">Biography</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed font-light italic">
                    "Passionate about bridging the gap between raw data and intelligent solutions. 
                    I thrive on building scalable systems that make a real impact."
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary-500/30 transition-colors">
                    <span className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1">Experience</span>
                    <span className="text-base text-white font-bold">2+ Years</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary-500/30 transition-colors">
                    <span className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1">Projects</span>
                    <span className="text-base text-white font-bold">15+ Built</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary-500/30 transition-colors col-span-2">
                    <span className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1">Location</span>
                    <span className="text-base text-white font-bold">India</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ProfileCard;
