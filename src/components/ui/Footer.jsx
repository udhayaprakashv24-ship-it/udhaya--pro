import React from 'react';
import { Github, Linkedin, Mail, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] py-16 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="flex space-x-8">
            <a href="https://github.com/udhayaprakashv24-ship-it" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-400 transition-all hover:scale-125 duration-300">
              <span className="sr-only">GitHub</span>
              <Github className="h-7 w-7" />
            </a>
            <a href="https://www.linkedin.com/in/udhaya-prakash-v-022b22374" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-400 transition-all hover:scale-125 duration-300">
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="h-7 w-7" />
            </a>
            <a href="mailto:udhayaprakashv.24@gmail.com" className="text-gray-500 hover:text-red-400 transition-all hover:scale-125 duration-300">
              <span className="sr-only">Email</span>
              <Mail className="h-7 w-7" />
            </a>
            <a href="https://x.com/VUdhaya63542" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-400 transition-all hover:scale-125 duration-300">
              <span className="sr-only">X (formerly Twitter)</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </a>
            <a href="https://www.instagram.com/the_usos_boy" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-400 transition-all hover:scale-125 duration-300">
              <span className="sr-only">Instagram</span>
              <Instagram className="h-7 w-7" />
            </a>
            <a href="https://youtube.com/@udhayaprakash.v20" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-400 transition-all hover:scale-125 duration-300">
              <span className="sr-only">YouTube</span>
              <Youtube className="h-7 w-7" />
            </a>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <p className="text-center text-base text-gray-400 font-medium">
              &copy; {currentYear} Udhaya Prakash V. All rights reserved.
            </p>
            <p className="text-gray-600 text-sm">
              Built with React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
