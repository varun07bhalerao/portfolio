import React from 'react';
import { motion } from 'framer-motion';
import { getTechIcon } from '../components/TechIcons';

const SKILLS_DATA = [
  {
    category: "Languages",
    skills: [
      { name: "JavaScript" },
      { name: "Python" },
      { name: "PHP" },
      { name: "SQL" }
    ]
  },
  {
    category: "Web & Apps",
    skills: [
      { name: "React" },
      { name: "Node.js" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "WordPress" }
    ]
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL" },
      { name: "Supabase" },
      { name: "Firebase" }
    ]
  },
  {
    category: "Data Analytics",
    skills: [
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Power BI" },
      { name: "Jupyter" }
    ]
  },
  {
    category: "Tools & Hostings",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "REST API" },
      { name: "Hostinger" },
      { name: "Figma" }
    ]
  },
  {
    category: "Cloud Services",
    skills: [
      { name: "AWS" },
      { name: "Azure" }
    ]
  }
];

const Skills = () => {
  return (
    <section 
      id="skills" 
      className="relative py-24 max-w-7xl mx-auto px-6 md:px-12 overflow-hidden"
    >
      {/* Glow effects */}
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-glow-cyan rounded-full blur-[120px] opacity-15 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-glow-purple rounded-full blur-[120px] opacity-15 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-accentCyan font-mono mb-2"
        >
          Expertise
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight uppercase"
        >
          Technical Skills
        </motion.h2>
        
        <div className="w-16 h-1 bg-gradient-to-r from-indigoDefault to-accentCyan rounded-full mt-4" />
      </div>

      {/* Skills Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SKILLS_DATA.map((cat, catIdx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: catIdx * 0.08 }}
            className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col hover:border-white/10 hover:shadow-glow-dual/5 transition-all duration-300"
          >
            {/* Category title */}
            <h3 className="font-heading font-bold text-lg text-white mb-6 text-left border-b border-white/5 pb-2 text-gradient-cyan">
              {cat.category}
            </h3>
            
            {/* Grid of Technology Logos */}
            <div className="flex flex-wrap gap-4 justify-start items-center">
              {cat.skills.map((skill, skillIdx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: skillIdx * 0.04 + 0.1 }}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center transition-all duration-300 relative group cursor-pointer hover:bg-white/5 hover:border-accentCyan/30 hover:shadow-glow-cyan hover:-translate-y-1"
                >
                  {/* Technology Logo */}
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    {getTechIcon(skill.name)}
                  </div>
                  
                  {/* Tooltip containing Technology Name */}
                  <div className="absolute bottom-[115%] left-1/2 -translate-x-1/2 bg-[#0c0c14] border border-white/10 px-3 py-1.5 rounded-xl text-[10px] md:text-xs font-mono font-semibold text-white shadow-xl pointer-events-none opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap z-20">
                    {skill.name}
                    {/* Tooltip little triangle */}
                    <div className="w-2 h-2 rotate-45 bg-[#0c0c14] border-r border-b border-white/10 absolute top-[82%] left-1/2 -translate-x-1/2 z-10" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
