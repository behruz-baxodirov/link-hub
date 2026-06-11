import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, tags, description }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="glass-card rounded-2xl overflow-hidden group hover:border-cyber-gold/50 hover:shadow-neon-gold transition-all duration-500 flex flex-col h-full bg-[#111]"
    >
      {/* Placeholder Image Area */}
      <div className="h-64 w-full bg-[#0a0a0a] relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyber-gold/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent"></div>
        <div className="absolute top-6 right-6 bg-cyber-gold text-black p-3 rounded-full shadow-neon-gold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
          <ExternalLink size={20} />
        </div>
      </div>
      
      {/* Content Area */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span key={idx} className="text-xs font-mono px-2 py-1 bg-white/5 text-cyber-slate rounded border border-white/10">
              {tag}
            </span>
          ))}
        </div>
        
        <p className="text-slate-400 text-sm leading-relaxed flex-1">
          {description}
        </p>
        
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center text-cyber-gold text-sm font-bold tracking-widest group-hover:text-white transition-colors cursor-pointer w-max uppercase">
          VIEW PROJECT <ExternalLink size={16} className="ml-2" />
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
