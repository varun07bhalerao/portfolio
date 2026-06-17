import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const EDUCATION_DATA = [
  {
    degree: "B.E. in Computer Engineering",
    duration: "2024 – 2027 (Ongoing)",
    institution: "Shivajirao S. Jondhale College of Engineering",
    details: [
      "Deepening core knowledge in data structures, design & analysis of algorithms, database management systems, and artificial intelligence.",
      "Engaging in advanced coursework related to full-stack architectures and machine learning implementations."
    ],
    gpa: null
  },
  {
    degree: "Diploma in Computer Engineering",
    duration: "2021 – 2024",
    institution: "Shivajirao S. Jondhale College of Engineering",
    details: [
      "Acquired fundamental knowledge of computer programming, software engineering practices, operating systems, and web technologies.",
      "Capstone Project: Client Management System (Developed a full-stack system for administrative course/student management using PHP, MySQL, and JS)."
    ],
    gpa: "84%"
  }
];

const Education = () => {
  return (
    <section 
      id="education" 
      className="relative py-24 max-w-7xl mx-auto px-6 md:px-12 overflow-hidden"
    >
      {/* Background glowing mesh */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-glow-cyan rounded-full blur-[120px] opacity-15 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-accentCyan font-mono mb-2"
        >
          Academics
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight uppercase"
        >
          Education
        </motion.h2>
        
        <div className="w-16 h-1 bg-gradient-to-r from-indigoDefault to-accentCyan rounded-full mt-4" />
      </div>

      {/* Education Timeline */}
      <div className="relative max-w-3xl mx-auto">
        {/* Vertical timeline line */}
        <div className="absolute left-4 md:left-[30px] top-2 bottom-2 w-[2px] bg-white/5" />

        <div className="space-y-12">
          {EDUCATION_DATA.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="relative flex items-start pl-12 md:pl-20"
            >
              {/* Timeline icon indicator */}
              <div className="absolute left-0 w-[34px] h-[34px] md:w-12 md:h-12 rounded-xl bg-[#0f0f16]/90 border border-white/10 flex items-center justify-center text-accentCyan shadow-lg z-10">
                <GraduationCap size={18} className="md:w-5 md:h-5 text-accentCyan" />
              </div>

              {/* Education details card */}
              <div className="glass-card-interactive p-6 md:p-8 rounded-2xl border border-white/5 text-left w-full">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="flex items-center gap-1.5 font-mono text-xs text-accentCyan">
                    <Calendar size={14} />
                    {edu.duration}
                  </span>
                  
                  {edu.gpa && (
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs">
                      <Award size={14} />
                      Score: {edu.gpa}
                    </span>
                  )}
                </div>

                <h3 className="font-heading font-bold text-xl text-white mb-2">
                  {edu.degree}
                </h3>
                
                <h4 className="font-heading font-medium text-sm md:text-base text-textSecondary mb-6 flex items-center gap-2">
                  <BookOpen size={14} className="text-accentPurple" />
                  {edu.institution}
                </h4>

                <div className="space-y-3 text-textSecondary text-xs md:text-sm leading-relaxed list-inside">
                  {edu.details.map((detail, idx) => (
                    <p key={idx} className="relative pl-4">
                      <span className="absolute left-0 top-2.5 w-1.5 h-1.5 rounded-full bg-indigoDefault" />
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
