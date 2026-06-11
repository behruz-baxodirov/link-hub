import React from 'react';
import { motion } from 'framer-motion';

const LinkCard = ({ title, subtitle, actionText, icon: Icon, primary, href, onClick }) => {
  const CardContent = () => (
    <div className={`relative flex items-center justify-between p-5 md:p-6 rounded-2xl transition-all duration-300 group
      ${primary 
        ? 'bg-gradient-to-r from-cyber-gold to-yellow-600 border border-cyber-gold text-black shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.7)] hover:scale-[1.02] scale-100 z-10' 
        : 'bg-[#181818] border border-white/10 shadow-[0_0_10px_rgba(212,175,55,0.03)] hover:border-cyber-gold/40 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:bg-[#1f1f1f] z-0'
      }
    `}>
      <div className="flex items-center gap-6 relative z-10">
        {/* Left Side: Icon Container */}
        <div className={`flex items-center justify-center w-14 h-14 rounded-xl transition-colors duration-300
          ${primary 
            ? 'bg-black/90 text-cyber-gold shadow-lg' 
            : 'bg-[#252525] border border-white/5 text-cyber-gold group-hover:bg-cyber-gold/20 group-hover:border-cyber-gold/30'
          }
        `}>
          <Icon size={24} />
        </div>
        
        {/* Middle: Text Area */}
        <div className="flex flex-col text-left">
          <span className={`text-[10px] tracking-widest uppercase font-bold mb-1 ${primary ? 'text-black/70' : 'text-slate-400'}`}>
            {subtitle}
          </span>
          <h3 className={`text-xl md:text-2xl font-black tracking-wide transition-all ${primary ? 'text-black' : 'text-white group-hover:text-glow-white'}`}>
            {title}
          </h3>
        </div>
      </div>
      
      {/* Right Side: Action Text/Arrow */}
      <div className={`flex items-center text-xs font-bold tracking-widest uppercase transition-colors relative z-10 ${primary ? 'text-black' : 'text-slate-400 group-hover:text-cyber-gold'}`}>
        {actionText}
        <motion.div 
          className="ml-2"
          initial={{ x: 0 }}
          whileHover={{ x: 5 }}
        >
          →
        </motion.div>
      </div>

      {/* Internal ambient glow for non-primary buttons */}
      {!primary && (
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
      )}
    </div>
  );

  const motionProps = {
    whileHover: { scale: primary ? 1.02 : 1.01 },
    whileTap: { scale: 0.98 },
    className: "w-full block focus:outline-none"
  };

  if (href) {
    return (
      <motion.a href={href} target="_blank" rel="noopener noreferrer" {...motionProps}>
        <CardContent />
      </motion.a>
    );
  }

  return (
    <motion.button onClick={onClick} {...motionProps}>
      <CardContent />
    </motion.button>
  );
};

export default LinkCard;
