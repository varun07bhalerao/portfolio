import React from 'react';
import { motion } from 'framer-motion';

const STATS = [
  { value: "12+", label: "Projects Completed", description: "Built and deployed software products" },
  { value: "25+", label: "Technologies Known", description: "Languages, tools & databases" },
  { value: "5+", label: "Years Learning", description: "Evolving computer science skills" },
  { value: "10+", label: "Clients Served", description: "Custom corporate web solutions" }
];

const About = () => {
  return (
    <section 
      id="about" 
      className="relative py-24 max-w-7xl mx-auto px-6 md:px-12 overflow-hidden"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-glow-purple rounded-full blur-[120px] opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-accentCyan font-mono mb-2"
        >
          Overview
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight uppercase"
        >
          About Me
        </motion.h2>
        
        <div className="w-16 h-1 bg-gradient-to-r from-indigoDefault to-accentCyan rounded-full mt-4" />
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Story Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 text-left"
        >
          <h3 className="font-heading font-semibold text-xl md:text-2xl text-white mb-6">
            Building the next generation of intelligent software solutions.
          </h3>
          
          <div className="space-y-6 text-textSecondary text-sm md:text-base leading-relaxed">
            <p>
              I am a final-year <strong className="text-white">Computer Engineering student</strong> with a focus on full-stack web development, Python programming, and AI-powered application development. I specialize in React.js, Python, PHP, SQL, Firebase, Supabase, and data analytics tools including Pandas, NumPy, and Power BI.
            </p>
            <p>
              As the <strong className="text-white">Co-Founder and Web Developer</strong> at <a href="https://creaspace.in" target="_blank" rel="noopener noreferrer" className="text-accentCyan hover:underline">Creā Space</a>, I design and deliver high-performance web applications and workflow automation tools for clients across multiple industries.
            </p>
            <p>
              I am highly passionate about software engineering, machine learning, and translating complex customer requirements into responsive, scalable, and modern digital ecosystems.
            </p>
          </div>

          <div className="mt-8 p-4 rounded-xl bg-white/[0.02] border border-white/5 flex gap-4 items-center">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accentPurple/15 flex items-center justify-center text-accentPurple text-lg font-bold">
              ⚡
            </div>
            <div>
              <p className="text-white font-medium text-sm">Passionate problem solver</p>
              <p className="text-textSecondary text-xs">Dedicated to writing clean, maintainable, and optimized code.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Statistics Grid */}
        <div className="lg:col-span-6 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card-interactive p-6 rounded-2xl flex flex-col justify-between text-left"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigoDefault via-purpleDefault to-accentCyan mb-2">
                  {stat.value}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-base md:text-lg mb-1">
                    {stat.label}
                  </h4>
                  <p className="text-textSecondary text-xs md:text-sm">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
