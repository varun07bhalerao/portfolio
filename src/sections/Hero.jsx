import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import DeveloperWorkspace from '../components/DeveloperWorkspace';

const SUBTITLES = [
  "AI Developer",
  "Full Stack Developer",
  "Python & ML Developer",
  "Web Developer Intern @ Creā Space",
  "Final-Year Computer Engineering Student"
];

const Hero = () => {
  const [text, setText] = useState('');
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeSubtitle = SUBTITLES[subtitleIndex];
    
    const handleType = () => {
      if (!isDeleting) {
        setText(activeSubtitle.substring(0, text.length + 1));
        setTypingSpeed(80);
        
        if (text === activeSubtitle) {
          // Pause before deleting
          setIsDeleting(true);
          setTypingSpeed(1800);
        }
      } else {
        setText(activeSubtitle.substring(0, text.length - 1));
        setTypingSpeed(40);
        
        if (text === '') {
          setIsDeleting(false);
          setSubtitleIndex((prevIndex) => (prevIndex + 1) % SUBTITLES.length);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, subtitleIndex, typingSpeed]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  const handleScrollToResume = (e) => {
    e.preventDefault();
    const target = document.querySelector('#resume');
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden max-w-7xl mx-auto px-6 md:px-12"
    >
      {/* Dynamic ambient mesh glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-glow-purple rounded-full blur-[100px] opacity-40 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-glow-cyan rounded-full blur-[100px] opacity-30 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        
        {/* Left Side: Headline & Bio */}
        <div className="lg:col-span-7 flex flex-col text-left">
          
          {/* Accent Header */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit mb-6 text-accentCyan text-xs md:text-sm font-mono"
          >
            <span className="w-2 h-2 rounded-full bg-accentCyan animate-pulse" />
            <span>Open for Opportunities</span>
          </motion.div>

          {/* Large Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-white mb-4 uppercase"
          >
            VARUN BHALERAO
          </motion.h1>

          {/* Subtitle Typewriter Container */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-8 md:h-10 text-lg md:text-2xl font-heading font-medium tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-accentCyan via-accentPurple to-indigoDefault mb-6 flex items-center"
          >
            <span>{text}</span>
            <span className="w-[3px] h-6 bg-accentCyan ml-1 animate-pulse" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-textSecondary text-sm md:text-lg max-w-xl leading-relaxed mb-10"
          >
            Building intelligent software, modern web applications, and scalable digital solutions that solve real-world problems.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="btn-primary flex items-center gap-2 group text-white text-sm md:text-base cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="https://drive.google.com/file/d/1LOTZon1b7dhL0DYPRIRI82aijxy1IXws/view?usp=drive_link"
              onClick={handleScrollToResume}
              className="btn-secondary flex items-center gap-2 text-textSecondary hover:text-white text-sm md:text-base cursor-pointer"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <div className="flex items-center gap-3 ml-2">
              <a
                href="https://github.com/varun07bhalerao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-accentCyan/30 text-textSecondary hover:text-white flex items-center justify-center hover:scale-105 transition-all duration-300"
                title="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/varun-bhalerao-1588a3266/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-accentCyan/30 text-textSecondary hover:text-white flex items-center justify-center hover:scale-105 transition-all duration-300"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Developer Illustration */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <DeveloperWorkspace />
        </div>

      </div>
    </section>
  );
};

export default Hero;
