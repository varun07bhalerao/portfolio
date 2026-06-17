import React from 'react';
import { Globe } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#08080c]/60 backdrop-blur-md py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Copyright & Branding */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="font-heading font-bold text-lg text-white mb-2 tracking-wide uppercase hover:opacity-85 transition-opacity"
          >
            VARUN BHALERAO
          </a>
          <p className="text-textSecondary text-xs">
            &copy; {currentYear} Varun Bhalerao. All rights reserved.
          </p>
        </div>

        {/* Center: Build tech */}
        <div className="text-center">
          <p className="text-textSecondary text-xs font-mono">
            Design & Developed by Varun Bhalerao{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigoDefault to-accentCyan font-semibold">
              
            </span>
          </p>
        </div>

        {/* Right Side: Social links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/varun07bhalerao"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-accentCyan/30 text-textSecondary hover:text-white flex items-center justify-center transition-all duration-300"
            title="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/varun-bhalerao-1588a3266/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-accentCyan/30 text-textSecondary hover:text-white flex items-center justify-center transition-all duration-300"
            title="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="https://creaspace.in"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-accentCyan/30 text-textSecondary hover:text-white flex items-center justify-center transition-all duration-300"
            title="Creā Space"
          >
            <Globe size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
