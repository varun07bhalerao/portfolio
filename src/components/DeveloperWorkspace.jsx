import React from 'react';
import { motion } from 'framer-motion';

const FloatingIcon = ({ delay, x, y, children, name }) => (
  <motion.div
    initial={{ y: y }}
    animate={{ 
      y: [y, y - 15, y],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay
    }}
    style={{ left: x, top: y }}
    className="absolute z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0f0f16]/90 border border-white/5 shadow-glow-cyan/5 text-[10px] md:text-xs font-mono font-medium text-textSecondary backdrop-blur-md select-none hover:border-accentCyan/30 hover:text-white transition-colors duration-300"
  >
    {children}
    <span>{name}</span>
  </motion.div>
);

const DeveloperWorkspace = () => {
  return (
    <div className="relative w-full h-[350px] md:h-[480px] flex items-center justify-center select-none">
      {/* Background glow meshes */}
      <div className="absolute inset-0 bg-glow-purple rounded-full blur-[100px] opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-glow-cyan rounded-full blur-[100px] opacity-20 pointer-events-none" />
      
      {/* Main Coding Dashboard Mockup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[420px] md:max-w-[500px] h-[280px] md:h-[360px] glass-card rounded-2xl border border-white/5 relative overflow-hidden flex flex-col"
      >
        {/* Terminal Header */}
        <div className="h-10 border-b border-white/5 bg-white/[0.02] flex items-center px-4 justify-between">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/60" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <span className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-[11px] font-mono text-textSecondary uppercase tracking-widest">workspace.env</span>
          <div className="w-12" />
        </div>

        {/* Terminal Contents */}
        <div className="flex-1 p-5 font-mono text-xs md:text-sm text-left overflow-hidden flex flex-col justify-between">
          {/* Section 1: AI Model init */}
          <div>
            <span className="text-accentCyan">import</span> AIModel, FullStackApp <span className="text-accentCyan">from</span> <span className="text-accentPurple">"creaspace-solutions"</span>;
            <br />
            <span className="text-[#6366F1]">const</span> dev = <span className="text-accentCyan">new</span> <span className="text-[#06B6D4]">Developer</span>("Varun Bhalerao");
          </div>

          {/* Section 2: Neural Net Visualization (SVG) */}
          <div className="my-3 flex-1 relative flex items-center justify-center overflow-hidden">
            <svg className="w-full h-full opacity-60" viewBox="0 0 300 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Grid Lines */}
              <line x1="10" y1="60" x2="90" y2="20" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="10" y1="60" x2="90" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="10" y1="60" x2="90" y2="100" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              
              <line x1="90" y1="20" x2="190" y2="20" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="90" y1="20" x2="190" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="90" y1="60" x2="190" y2="20" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="90" y1="60" x2="190" y2="100" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="90" y1="100" x2="190" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="90" y1="100" x2="190" y2="100" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              <line x1="190" y1="20" x2="270" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="190" y1="60" x2="270" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="190" y1="100" x2="270" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              {/* Data pulse animation */}
              <motion.circle 
                r="3" 
                fill="#00E5FF" 
                animate={{
                  cx: [10, 90, 190, 270],
                  cy: [60, 20, 60, 60],
                  opacity: [0, 1, 1, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle 
                r="3" 
                fill="#A855F7" 
                animate={{
                  cx: [10, 90, 190, 270],
                  cy: [60, 100, 60, 60],
                  opacity: [0, 1, 1, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 2 }}
              />

              {/* Nodes */}
              {/* Input Node */}
              <circle cx="10" cy="60" r="6" fill="#6366F1" className="animate-pulse" />
              <circle cx="10" cy="60" r="10" stroke="#6366F1" strokeWidth="1.5" className="animate-ping" opacity="0.3" />
              
              {/* Hidden Layer Nodes */}
              <circle cx="90" cy="20" r="6" fill="#8B5CF6" />
              <circle cx="90" cy="60" r="6" fill="#8B5CF6" />
              <circle cx="90" cy="100" r="6" fill="#8B5CF6" />

              <circle cx="190" cy="20" r="6" fill="#A855F7" />
              <circle cx="190" cy="60" r="6" fill="#A855F7" />
              <circle cx="190" cy="100" r="6" fill="#A855F7" />

              {/* Output Node */}
              <circle cx="270" cy="60" r="8" fill="#00E5FF" className="animate-pulse" />
              <circle cx="270" cy="60" r="14" stroke="#00E5FF" strokeWidth="1.5" className="animate-ping" opacity="0.3" />
            </svg>
          </div>

          {/* Section 3: App build status */}
          <div className="border-t border-white/5 pt-3 flex items-center justify-between text-textSecondary">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[11px] md:text-xs">AI pipeline compiled successfully</span>
            </div>
            <span className="text-[11px] md:text-xs text-accentCyan font-bold">PORT: 3000</span>
          </div>
        </div>
      </motion.div>

      {/* Floating Tech Tags */}
      {/* React */}
      <FloatingIcon name="React.js" x="5%" y="10%" delay={0}>
        <span className="text-cyan-400 font-bold">⚛</span>
      </FloatingIcon>
      
      {/* Python */}
      <FloatingIcon name="Python" x="78%" y="15%" delay={1.2}>
        <span className="text-yellow-400">🐍</span>
      </FloatingIcon>

      {/* JavaScript */}
      <FloatingIcon name="JavaScript" x="-2%" y="60%" delay={2.4}>
        <span className="text-yellow-300 font-bold">JS</span>
      </FloatingIcon>

      {/* SQL */}
      <FloatingIcon name="SQL" x="75%" y="65%" delay={0.6}>
        <span className="text-indigo-400">🛢</span>
      </FloatingIcon>

      {/* Git */}
      <FloatingIcon name="Git" x="40%" y="-15%" delay={1.8}>
        <span className="text-orange-500 font-bold">⌥</span>
      </FloatingIcon>

      {/* Supabase */}
      <FloatingIcon name="Supabase" x="42%" y="84%" delay={3}>
        <span className="text-emerald-400 font-bold">⚡</span>
      </FloatingIcon>
    </div>
  );
};

export default DeveloperWorkspace;
