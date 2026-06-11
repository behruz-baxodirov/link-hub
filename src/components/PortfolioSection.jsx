import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import ProjectCard from './ProjectCard';

const projectsData = [
  {
    id: 1,
    title: "AI Content Automation Framework",
    tags: ["Python", "OpenAI API", "React", "Automation"],
    category: "AI Projects",
    description: "Built custom automated visual content pipelines for consumer brands to scale Instagram carousel engagement by 300% without human intervention."
  },
  {
    id: 2,
    title: "High-Ticket Launch 'Progrev' Engine",
    tags: ["Marketing", "Funnels", "Conversion"],
    category: "Marketing & Progrev",
    description: "Designed a multi-stage behavioral warm-up campaign integrating conversion marketing with smart automated interaction tools, generating 45% more qualified leads."
  },
  {
    id: 3,
    title: "Data-Driven Consumer Analysis",
    tags: ["Data Viz", "Next.js", "Analytics"],
    category: "Marketing & Progrev",
    description: "Managed and visualized data analysis systems tracking over 14,000 data entries for targeted localized market positioning."
  }
];

const PortfolioSection = ({ onBack }) => {
  const [filter, setFilter] = useState('All');
  
  const tabs = ['All', 'AI Projects', 'Marketing & Progrev'];
  
  const filteredProjects = projectsData.filter(p => filter === 'All' || p.category === filter);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto px-4 pb-24"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-400 hover:text-white transition-colors group px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10"
        >
          <ArrowLeft size={20} className="mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold tracking-wider text-sm">BACK TO MAIN</span>
        </button>
        
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white">
          MY <span className="text-cyber-gold">PORTFOLIO</span>
        </h2>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-4 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
              filter === tab 
                ? 'bg-cyber-gold text-black shadow-neon-gold border border-cyber-gold' 
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Projects Grid - Large sequential layout */}
      <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default PortfolioSection;
