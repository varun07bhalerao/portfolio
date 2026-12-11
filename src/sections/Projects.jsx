import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Cpu, Layout, Activity, FileText, Database, Shield, Sparkles } from 'lucide-react';
import { Github } from '../components/BrandIcons';

const CATEGORIES = ["All", "AI & ML", "Web Dev", "Software"];

const PROJECTS = [
  {
    id: 1,
    title: "VyaparMitra – AI-Powered Business Assistant",
    description: "Built an AI-powered platform for small merchants with voice-based bookkeeping, invoice data extraction, customer credit (Udhar) tracking, and an interactive analytics & GST insights dashboard.",
    tech: ["React", "TypeScript", "Python", "Gemini AI", "ElevenLabs", "Supabase"],
    github: "https://github.com/varun07bhalerao",
    category: "AI & ML",
    icon: <Sparkles className="text-accentCyan" size={24} />,
    color: "from-cyan-500 to-teal-500"
  },
  {
    id: 2,
    title: "WebCraft – AI Website Builder",
    description: "Developed an AI-powered website builder that enables users to create professional websites through an intuitive, no-code interface. Implemented customizable templates, responsive design generation, and automated website creation workflows.",
    tech: ["React", "JavaScript", "Tailwind CSS", "AI"],
    github: "https://github.com/varun07bhalerao/webcraft-your-website-built",
    category: "Web Dev",
    icon: <Layout className="text-accentCyan" size={24} />,
    color: "from-[#00E5FF] to-[#6366F1]"
  },
  {
    id: 3,
    title: "SkillBridge – AI Resume Analyser & Career Guidance",
    description: "Built a full-stack AI career guidance system using multi-stage NLP parsing to extract skills, identify skill gaps, match roles, and deliver data-driven career recommendations.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Python", "ML", "Supabase", "APIs"],
    github: "https://github.com/varun07bhalerao",
    category: "AI & ML",
    icon: <Cpu className="text-accentPurple" size={24} />,
    color: "from-[#8B5CF6] to-[#A855F7]"
  },
  {
    id: 4,
    title: "FitFuel – ML Diet & Fitness Planner",
    description: "Built an ML recommendation system predicting fitness goals (lean muscle, bulking, weight loss) with BMI-based classification and meal plans computing full macro/micronutrient breakdowns.",
    tech: ["React", "JavaScript", "Python", "Scikit-learn", "NLP", "Pandas"],
    github: "https://github.com/varun07bhalerao",
    category: "AI & ML",
    icon: <Activity className="text-pink-500" size={24} />,
    color: "from-pink-500 to-[#8B5CF6]"
  },
  {
    id: 5,
    title: "Billing System Desktop App",
    description: "Developed a desktop billing application with invoice generation, customer management, and transaction tracking capabilities, featuring offline reliability.",
    tech: ["Python", "Tkinter", "MySQL"],
    github: "https://github.com/varun07bhalerao/Billing-System-Python",
    category: "Software",
    icon: <FileText className="text-yellow-500" size={24} />,
    color: "from-yellow-500 to-orange-500"
  },
  {
    id: 6,
    title: "Client Management System",
    description: "Built a web-based management system for technical classes to manage students, staff, fees, and courses efficiently, with detailed administrative dashboards.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/varun07bhalerao/Client-Management-System-",
    category: "Web Dev",
    icon: <Database className="text-blue-500" size={24} />,
    color: "from-blue-500 to-indigo-500"
  },
  {
    id: 7,
    title: "Creā Leads Finder",
    description: "Developed a lead generation platform to identify business opportunities, analyze digital presence, and support outreach automation for local sales teams.",
    tech: ["React", "JavaScript", "API Integration", "Automation"],
    github: "https://github.com/varun07bhalerao/crea-leads-finder",
    category: "Web Dev",
    icon: <Shield className="text-emerald-500" size={24} />,
    color: "from-emerald-500 to-[#06B6D4]"
  }
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All"
    ? PROJECTS
    : PROJECTS.filter(project => project.category === activeTab);

  return (
    <section 
      id="projects" 
      className="relative py-24 max-w-7xl mx-auto px-6 md:px-12 overflow-hidden"
    >
      {/* Background glowing mesh */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-glow-purple rounded-full blur-[140px] opacity-15 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glow-cyan rounded-full blur-[140px] opacity-15 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-accentCyan font-mono mb-2"
        >
          Portfolio
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight uppercase"
        >
          Featured Projects
        </motion.h2>
        
        <div className="w-16 h-1 bg-gradient-to-r from-indigoDefault to-accentCyan rounded-full mt-4" />
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
        {CATEGORIES.map((cat, idx) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-5 py-2 rounded-xl text-xs md:text-sm font-heading font-medium tracking-wide transition-all duration-300 relative cursor-pointer ${
              activeTab === cat 
                ? 'text-white border border-transparent' 
                : 'text-textSecondary hover:text-white border border-white/5 bg-white/[0.01]'
            }`}
          >
            {activeTab === cat && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute inset-0 bg-gradient-to-r from-indigoDefault to-accentPurple rounded-xl -z-10 shadow-glow-purple/20"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={proj.id}
              className="glass-card-interactive flex flex-col rounded-2xl border border-white/5 overflow-hidden h-full"
            >
              {/* Project Image (Dynamic Glowing Gradient illustration) */}
              <div className={`h-40 bg-gradient-to-br ${proj.color} relative overflow-hidden flex items-center justify-center p-6 opacity-85 hover:opacity-100 transition-opacity duration-300`}>
                {/* Visual mesh pattern */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                <div className="absolute inset-0 bg-[#0A0A0F]/20 backdrop-blur-[2px]" />
                
                {/* Glowing sphere inside */}
                <div className="absolute w-28 h-28 bg-white/10 rounded-full blur-xl animate-pulse" />
                
                {/* Project Icon */}
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#0A0A0F]/90 border border-white/10 flex items-center justify-center shadow-lg">
                  {proj.icon}
                </div>

                {/* Tech tag label */}
                <span className="absolute top-4 right-4 bg-[#0A0A0F]/80 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/5 font-mono text-[9px] text-textSecondary uppercase tracking-wider">
                  {proj.category}
                </span>
              </div>

              {/* Card Contents */}
              <div className="p-6 flex-1 flex flex-col justify-between text-left">
                <div>
                  <h3 className="font-heading font-bold text-lg text-white mb-3 hover:text-accentCyan transition-colors">
                    {proj.title}
                  </h3>
                  
                  <p className="text-textSecondary text-xs md:text-sm leading-relaxed mb-6 h-[88px] overflow-hidden line-clamp-4">
                    {proj.description}
                  </p>
                </div>

                <div>
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.tech.map(t => (
                      <span 
                        key={t}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/5 font-mono text-[10px] text-textSecondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-medium text-textSecondary hover:text-white flex items-center gap-1.5 transition-colors group cursor-pointer"
                    >
                      <Github size={14} className="group-hover:scale-110 transition-transform" />
                      <span>Code Repository</span>
                    </a>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;
