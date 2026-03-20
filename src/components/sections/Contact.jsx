import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Download, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate form submission delay or actual API integration
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setFormStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0f172a] relative z-10 overflow-hidden">
      {/* Background visual element */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_10%,rgba(239,68,68,0.03),transparent_50%)] z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-red-500 mx-auto rounded-full mb-8 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-gray-400 font-light"
          >
            Always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass rounded-2xl p-10 border border-slate-800/50 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-8 border-b border-slate-800 pb-5">
                Contact Information
              </h3>
              
              <div className="space-y-8">
                <a href="mailto:udhayaprakashv.24@gmail.com" className="flex items-start group">
                  <div className="w-14 h-14 bg-slate-800/80 rounded-2xl flex items-center justify-center text-red-400 group-hover:bg-red-500 group-hover:text-white transition-all duration-300 mr-5 shadow-lg">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">Email Me</p>
                    <p className="text-lg font-semibold text-gray-200 group-hover:text-red-400 transition-colors break-all">
                      udhayaprakashv.24@gmail.com
                    </p>
                  </div>
                </a>

                <a href="tel:+919025294998" className="flex items-start group">
                  <div className="w-14 h-14 bg-slate-800/80 rounded-2xl flex items-center justify-center text-red-400 group-hover:bg-red-500 group-hover:text-white transition-all duration-300 mr-5 shadow-lg">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">Call Me</p>
                    <p className="text-lg font-semibold text-gray-200 group-hover:text-red-400 transition-colors">
                      +91 90252 94998
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-12 pt-10 border-t border-slate-800">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="/resume.pdf"
                  download
                  className="w-full flex items-center justify-center px-8 py-4 border-2 border-red-500/30 text-base font-bold rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-lg hover:shadow-red-500/20"
                >
                  <Download className="mr-3 h-5 w-5" />
                  Download Resume
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 glass rounded-2xl p-10 border border-slate-800/50 shadow-2xl"
          >
            <form action="https://formspree.io/f/mqazwrjv" method="POST" onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-5 py-4 bg-slate-800/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all outline-none text-white placeholder:text-gray-600"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-5 py-4 bg-slate-800/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all outline-none text-white placeholder:text-gray-600"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-5 py-4 bg-slate-800/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all outline-none text-white placeholder:text-gray-600"
                  placeholder="How can I help you?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  className="w-full px-5 py-4 bg-slate-800/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all outline-none resize-none text-white placeholder:text-gray-600"
                  placeholder="Let's build something great together..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={formStatus !== 'idle'}
                className="w-full flex items-center justify-center px-10 py-5 border border-transparent text-lg font-black rounded-xl text-white bg-red-600 hover:bg-red-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-[0_10px_30px_rgba(239,68,68,0.3)] hover:shadow-red-500/50"
              >
                {formStatus === 'submitting' ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                  </span>
                ) : formStatus === 'success' ? (
                  <span className="flex items-center text-white">
                    <CheckCircle2 className="mr-3 h-6 w-6" />
                    Message Sent!
                  </span>
                ) : (
                  <span className="flex items-center">
                    Send Message
                    <Send className="ml-3 h-6 w-6" />
                  </span>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
