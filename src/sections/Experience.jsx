import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ExternalLink } from 'lucide-react';

const EXPERIENCES = [
  {
    role: "Web Developer Intern",
    company: "Creā Space",
    link: "https://creaspace.in",
    duration: "Feb 2026 – Oct 2026",
    responsibilities: [
      "Developed full-stack business applications and automation workflows using React.js, JavaScript, PHP, SQL, and APIs.",
      "Built backend integrations and data-driven workflows for business process automation and client-specific software solutions.",
      "Translated ambiguous business requirements into functional software prototypes and production-ready web solutions.",
      "Collaborated with the development team to develop, test, deploy, debug, and optimize software components."
    ],
    highlight: true
  },
  {
    role: "Python Developer Intern",
    company: "Accennovate Tech Solution Pvt. Ltd.",
    link: null,
    duration: "Jun 2023 – Aug 2023",
    responsibilities: [
      "Developed backend web application modules in Python and TKinter.",
      "Designed and queried MySQL databases.",
      "Managed Git version control."
    ],
    highlight: false
  }
];

const Experience = () => {
  return (
    <section 
      id="experience" 
      className="relative py-24 max-w-7xl mx-auto px-6 md:px-12 overflow-hidden"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-glow-purple rounded-full blur-[140px] opacity-15 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-accentCyan font-mono mb-2"
        >
          Journey
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight uppercase"
        >
          Work Experience
        </motion.h2>
        
        <div className="w-16 h-1 bg-gradient-to-r from-indigoDefault to-accentCyan rounded-full mt-4" />
      </div>

      {/* Experience Timeline Grid */}
      <div className="relative max-w-3xl mx-auto mt-12">
        {/* Central Vertical Line (hidden on small mobile, visible on tablet+) */}
        <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-indigoDefault via-purpleDefault to-transparent hidden md:block" />

        <div className="space-y-12">
          {EXPERIENCES.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={exp.company + exp.role}
                className="relative flex flex-col md:flex-row md:justify-between items-stretch w-full"
              >
                {/* Timeline Dot Indicator */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#0a0a0f] border-2 border-accentCyan -translate-x-1.5 md:-translate-x-2 z-10 hidden md:block mt-6">
                  <div className="w-2 h-2 rounded-full bg-accentCyan animate-ping absolute inset-0.5 opacity-60" />
                </div>

                {/* Left side spacer/item (alternates) */}
                <div className={`w-full md:w-[46%] ${isEven ? 'md:order-1' : 'md:order-3 md:text-right'}`}>
                  {/* Left Side Content - Only show details if isEven, otherwise it's empty */}
                  {isEven && (
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                      className={`glass-card p-6 md:p-8 rounded-2xl border ${
                        exp.highlight ? 'border-accentCyan/20 shadow-glow-cyan/5' : 'border-white/5'
                      } text-left flex flex-col justify-between h-full`}
                    >
                      <div>
                        {/* Header metadata */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <span className="flex items-center gap-1.5 font-mono text-xs text-accentCyan">
                            <Calendar size={14} />
                            {exp.duration}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-textSecondary text-[10px] uppercase font-mono tracking-wider">
                            Internship
                          </span>
                        </div>

                        {/* Role & Company */}
                        <h3 className="font-heading font-bold text-xl text-white mb-1">
                          {exp.role}
                        </h3>
                        
                        <div className="flex items-center gap-2 mb-6 text-sm font-medium text-textSecondary">
                          <Briefcase size={14} className="text-accentPurple" />
                          <span>{exp.company}</span>
                        </div>

                        {/* Responsibilities list */}
                        <ul className="space-y-3 text-textSecondary text-xs md:text-sm leading-relaxed mb-6 list-disc list-outside pl-4">
                          {exp.responsibilities.map((resp, i) => (
                            <li key={i}>{resp}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Action website link */}
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary w-fit text-xs md:text-sm py-2 px-4 flex items-center gap-2 mt-4 cursor-pointer"
                        >
                          <span>Visit Website</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* Vertical spacer for mobile layout */}
                <div className="w-[8%] order-2 hidden md:block" />

                {/* Right side spacer/item (alternates) */}
                <div className={`w-full md:w-[46%] ${isEven ? 'md:order-3' : 'md:order-1'}`}>
                  {/* Right Side Content - Only show details if NOT isEven, otherwise empty */}
                  {!isEven && (
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                      className={`glass-card p-6 md:p-8 rounded-2xl border ${
                        exp.highlight ? 'border-accentCyan/20 shadow-glow-cyan/5' : 'border-white/5'
                      } text-left flex flex-col justify-between h-full`}
                    >
                      <div>
                        {/* Header metadata */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <span className="flex items-center gap-1.5 font-mono text-xs text-accentCyan">
                            <Calendar size={14} />
                            {exp.duration}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-textSecondary text-[10px] uppercase font-mono tracking-wider">
                            Internship
                          </span>
                        </div>

                        {/* Role & Company */}
                        <h3 className="font-heading font-bold text-xl text-white mb-1">
                          {exp.role}
                        </h3>
                        
                        <div className="flex items-center gap-2 mb-6 text-sm font-medium text-textSecondary">
                          <Briefcase size={14} className="text-accentPurple" />
                          <span>{exp.company}</span>
                        </div>

                        {/* Responsibilities list */}
                        <ul className="space-y-3 text-textSecondary text-xs md:text-sm leading-relaxed list-disc list-outside pl-4">
                          {exp.responsibilities.map((resp, i) => (
                            <li key={i}>{resp}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
