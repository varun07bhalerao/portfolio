import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileSpreadsheet } from 'lucide-react';

const Resume = () => {
  return (
    <section 
      id="resume" 
      className="relative py-24 max-w-7xl mx-auto px-6 md:px-12 overflow-hidden"
    >
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-glow-purple rounded-full blur-[140px] opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-accentCyan font-mono mb-2"
        >
          Credentials
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight uppercase"
        >
          Curriculum Vitae
        </motion.h2>
        
        <div className="w-16 h-1 bg-gradient-to-r from-indigoDefault to-accentCyan rounded-full mt-4" />
      </div>

      {/* Large Premium CTA Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto glass-card border border-white/5 rounded-3xl p-8 md:p-12 relative overflow-hidden text-center shadow-glow-dual/5"
      >
        {/* Glow orb behind */}
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-indigoDefault/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-accentCyan/10 rounded-full blur-3xl pointer-events-none" />

        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-accentCyan flex items-center justify-center mx-auto mb-6 shadow-lg">
          <FileSpreadsheet size={28} />
        </div>

        {/* Title */}
        <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mb-4 uppercase">
          Looking for a Full-Stack & AI developer?
        </h3>
        
        <p className="text-textSecondary text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-8">
          Download my ATS-friendly resume to view details about my academic records, full-stack systems engineering competencies, machine learning projects, and work history.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center items-center">
          <a
            href="https://drive.google.com/file/d/1AQN8V_-6oY2LYs9ayEEZzoe9H6PyRpaY/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-2 text-white text-sm md:text-base cursor-pointer"
          >
            <Eye size={18} />
            <span>View Resume Online</span>
          </a>

          <a
            href="https://drive.google.com/file/d/1AQN8V_-6oY2LYs9ayEEZzoe9H6PyRpaY/view?usp=drive_link"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2 text-textSecondary hover:text-white text-sm md:text-base cursor-pointer"
          >
            <Download size={18} />
            <span>Download PDF</span>
          </a>
        </div>

        {/* ATS label */}
        <div className="mt-8 font-mono text-[10px] text-textSecondary uppercase tracking-widest bg-white/[0.02] border border-white/5 px-4 py-2 rounded-lg w-fit mx-auto">
          ATS-Friendly Layout • PDF Format • Updated June 2026
        </div>
      </motion.div>
    </section>
  );
};

export default Resume;
