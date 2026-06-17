import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

const MENU_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Change navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll spy logic
      const scrollPosition = window.scrollY + 150;
      for (const item of MENU_ITEMS) {
        const target = document.querySelector(item.href);
        if (target) {
          const top = target.offsetTop;
          const height = target.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href.substring(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0A0A0F]/80 backdrop-blur-lg border-b border-white/5 py-4 shadow-lg'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex items-center gap-2 font-heading font-bold text-2xl tracking-tight text-white hover:opacity-90 transition-all"
          >
            <span className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 group-hover:border-accentCyan/30 group-hover:shadow-glow-cyan transition-all duration-300">
              <span className="absolute inset-0 rounded-xl bg-gradient-to-tr from-indigoDefault to-accentCyan opacity-0 group-hover:opacity-10 transition-opacity" />
              VB
            </span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {MENU_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`nav-link ${
                  activeSection === item.href.substring(1) ? 'nav-link-active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials & Menu Trigger (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://github.com/varun07bhalerao"
              target="_blank"
              rel="noopener noreferrer"
              className="text-textSecondary hover:text-white transition-colors duration-300"
            >
              <Github size={20} />
            </a>
            <a
              href="[ADD_LINKEDIN_URL]"
              target="_blank"
              rel="noopener noreferrer"
              className="text-textSecondary hover:text-white transition-colors duration-300"
            >
              <Linkedin size={20} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="lg:hidden relative z-50 p-2 text-textSecondary hover:text-white focus:outline-none transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-30 lg:hidden flex flex-col justify-center items-center bg-[#0A0A0F]/98 backdrop-blur-xl px-6"
          >
            {/* Background ambient glows */}
            <div className="absolute top-1/4 right-0 w-72 h-72 bg-glow-purple rounded-full blur-[80px] pointer-events-none opacity-40" />
            <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-glow-cyan rounded-full blur-[80px] pointer-events-none opacity-40" />

            <div className="flex flex-col items-center gap-6 z-10 w-full">
              {MENU_ITEMS.map((item, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`font-heading text-2xl font-semibold tracking-wide py-2 ${
                    activeSection === item.href.substring(1)
                      ? 'text-accentCyan shadow-glow-cyan/5'
                      : 'text-textSecondary hover:text-white'
                  } transition-colors duration-300`}
                >
                  {item.label}
                </motion.a>
              ))}

              {/* Mobile Socials */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-6 mt-8"
              >
                <a
                  href="https://github.com/varun07bhalerao"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-textSecondary hover:text-white hover:border-accentCyan/30 transition-all duration-300"
                >
                  <Github size={22} />
                </a>
                <a
                  href="[ADD_LINKEDIN_URL]"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-textSecondary hover:text-white hover:border-accentCyan/30 transition-all duration-300"
                >
                  <Linkedin size={22} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
