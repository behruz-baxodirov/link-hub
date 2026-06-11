import React from 'react';
import { Zap } from 'lucide-react';

const Marquee = () => {
  const words = [
    "BAXODIROV BEHRUZ", "MARKETING", "PROGREV", 
    "AI AUTOMATION", "AI SPECIALIST", "BAXODIROV BEHRUZ", "MARKETING"
  ];
  
  // We duplicate the array to create a seamless infinite scroll
  const duplicatedWords = [...words, ...words];

  return (
    <div className="w-full bg-[#111111] border-b border-white/5 py-3 overflow-hidden flex items-center relative z-20">
      <div className="flex animate-marquee whitespace-nowrap min-w-max">
        {duplicatedWords.map((word, idx) => (
          <div key={idx} className="flex items-center mx-6">
            <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-slate-300 uppercase">
              {word}
            </span>
            <Zap size={14} className="ml-6 text-cyber-gold opacity-80" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
