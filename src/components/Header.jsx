import React from 'react';
import Avatar from './Avatar';

const Header = () => {
  return (
    <header className="flex flex-col items-center justify-center text-center space-y-6 pt-12 pb-8 px-4">
      <Avatar src="/avatar.png" alt="AI Expert Avatar" />
      
      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-rose-400">
          ALEX VANCE
        </h1>
        
        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold tracking-wider">
          <span className="px-3 py-1 rounded-full border border-cyber-blue text-cyber-blue shadow-[0_0_10px_rgba(6,182,212,0.3)] backdrop-blur-sm">
            AI EXPERT
          </span>
          <span className="px-3 py-1 rounded-full border border-cyber-slate text-cyber-slate shadow-[0_0_10px_rgba(148,163,184,0.3)] backdrop-blur-sm">
            MARKETING STRATEGIST
          </span>
          <span className="px-3 py-1 rounded-full border border-cyber-coral text-cyber-coral shadow-[0_0_10px_rgba(244,63,94,0.3)] backdrop-blur-sm">
            PROGREV SPECIALIST
          </span>
        </div>
        
        {/* Bio */}
        <p className="max-w-md mx-auto mt-4 text-slate-400 leading-relaxed font-medium">
          Architecting the future where Artificial Intelligence meets high-conversion marketing psychology.
        </p>
      </div>
    </header>
  );
};

export default Header;
