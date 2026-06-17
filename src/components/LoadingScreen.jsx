import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  "Initializing components...",
  "Running neural configurations...",
  "Loading full-stack modules...",
  "Compiling project datasets...",
  "Syncing Creā Space protocols...",
  "Ready."
];

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(timer);
          setIsDone(true);
          setTimeout(() => {
            onComplete();
          }, 600); // Allow exit animations to finish
          return 100;
        }
        
        // Progress steps increment
        const increment = Math.floor(Math.random() * 8) + 4;
        const nextProgress = Math.min(prevProgress + increment, 100);
        
        // Update steps based on progress
        const stepNum = Math.floor((nextProgress / 100) * LOADING_STEPS.length);
        if (stepNum < LOADING_STEPS.length && stepNum !== stepIndex) {
          setStepIndex(stepNum);
        }

        return nextProgress;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [stepIndex, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0A0A0F]"
        >
          {/* Futuristic ambient background glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-glow-purple rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glow-cyan rounded-full blur-[100px] pointer-events-none" />

          <div className="z-10 flex flex-col items-center max-w-xs w-full px-4">
            {/* VB Glowing Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative mb-8 flex items-center justify-center w-20 h-20 rounded-2xl bg-white/5 border border-white/10 shadow-glow-dual"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigoDefault via-purpleDefault to-accentCyan opacity-20 blur-md" />
              <span className="font-heading font-bold text-3xl text-gradient-primary">VB</span>
            </motion.div>

            {/* Terminal text status */}
            <div className="w-full text-left font-mono text-xs text-textSecondary mb-2 flex justify-between">
              <span className="h-4 truncate">{LOADING_STEPS[stepIndex]}</span>
              <span className="text-accentCyan">{progress}%</span>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full h-1.5 bg-white/5 border border-white/10 rounded-full overflow-hidden mb-8">
              <motion.div
                className="h-full bg-gradient-to-r from-indigoDefault via-purpleDefault to-accentCyan"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* Dev Branding */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <h2 className="font-heading text-sm uppercase tracking-[0.2em] text-white">VARUN BHALERAO</h2>
              <p className="font-body text-[10px] text-textSecondary uppercase mt-1 tracking-wider">AI & Full Stack Developer</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
