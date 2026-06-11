import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Send, Code, Briefcase, Camera, Mail } from 'lucide-react';

import Marquee from './components/Marquee';
import LinkCard from './components/LinkCard';
import PortfolioSection from './components/PortfolioSection';
import ContactModal from './components/ContactModal';

function App() {
  const [view, setView] = useState('links');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-slate-200 relative overflow-x-hidden selection:bg-cyber-gold selection:text-black font-sans flex flex-col">
      {/* Pure Black to very dark gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-br from-[#0a0a0a] via-black to-[#050505]"></div>
      
      {/* Minimal Gold Grid Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-gold-grid opacity-70 mix-blend-screen"></div>
      
      {/* Glow Orbs for ambient lighting */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyber-gold/15 blur-[150px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyber-gold/15 blur-[150px] pointer-events-none"></div>

      {/* Top Scrolling Marquee */}
      <Marquee />

      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-4 md:px-8 py-10 flex flex-col flex-1 justify-center">
        
        {/* Top Right Navigation - Contact Button Only */}
        <div className="w-full flex justify-end items-center mb-6">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-cyber-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(212,175,55,0.6)] flex items-center gap-3 font-extrabold tracking-wide hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.9)] transition-all duration-300"
          >
            <Mail size={18} /> ALOQAGA CHIQISH
          </button>
        </div>

        <AnimatePresence mode="wait">
          {view === 'links' ? (
            <motion.div 
              key="split-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 flex-1 items-center"
            >
              
              {/* LEFT COLUMN: Portrait */}
              <div className="lg:col-span-6 flex flex-col relative">
                
                {/* Gold Back-glow for the image */}
                <div className="absolute inset-0 bg-cyber-gold/20 blur-[80px] rounded-full z-0 pointer-events-none"></div>

                {/* Container with elegant hover scale and glow */}
                <div 
                  className="relative w-full h-[550px] lg:h-[620px] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(212,175,55,0.15)] group z-10 bg-[#111] transition-all duration-700 hover:border-cyber-gold/40 hover:shadow-[0_0_50px_rgba(212,175,55,0.4)] hover:scale-[1.02]"
                >
                  
                  {/* Subtle inner shadow */}
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] z-20 rounded-[2rem]"></div>

                  {/* Full Color Image with elegant slow scale and brightness increase on hover */}
                  <img 
                    src="/avatar.png" 
                    alt="Baxodirov Behruz Portrait" 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.08] group-hover:brightness-110 transition-all duration-[2s] ease-out z-0"
                  />
                  
                  {/* Bottom Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/40 to-transparent z-10 pointer-events-none"></div>
                  
                  {/* Tech Accents / HUD Overlay */}
                  <div className="absolute top-8 left-8 flex items-center gap-2 z-20">
                    <span className="text-[10px] tracking-[0.3em] text-cyber-gold font-bold uppercase drop-shadow-md">System Active</span>
                    <div className="w-2 h-2 rounded-full bg-cyber-gold animate-pulse shadow-neon-gold"></div>
                  </div>
                  <div className="absolute right-8 top-8 text-right hidden md:block z-20">
                    <span className="text-[10px] tracking-widest text-slate-300 font-mono drop-shadow-md">STATUS: OPTIMAL</span>
                  </div>
                  
                  {/* Name & Title */}
                  <div className="absolute bottom-10 left-10 right-10 flex flex-col md:flex-row md:items-end justify-between gap-6 z-20">
                    <div>
                      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-white text-glow-white mb-4 drop-shadow-[0_0_20px_rgba(0,0,0,1)]">
                        BAXODIROV<br />BEHRUZ
                      </h1>
                      <div className="flex flex-wrap gap-3 transition-transform duration-700 group-hover:-translate-y-2">
                        <span className="text-xs font-bold tracking-widest text-cyber-gold border border-cyber-gold/50 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-md shadow-[0_0_15px_rgba(212,175,55,0.3)]">MARKETING</span>
                        <span className="text-xs font-bold tracking-widest text-white border border-white/30 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-md">PROGREV</span>
                        <span className="text-xs font-bold tracking-widest text-white border border-white/30 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-md hidden sm:inline-block">AI EXPERT</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Links & Portfolio */}
              <div className="lg:col-span-6 flex flex-col justify-center relative z-20">
                <div className="flex flex-col gap-5 w-full lg:max-w-[90%] mx-auto lg:ml-auto lg:mr-0 relative">
                  
                  {/* Background ambient gold glow for the whole link section */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[80%] bg-cyber-gold/5 blur-[120px] pointer-events-none z-[-1]"></div>

                  <LinkCard 
                    icon={Send}
                    title="TELEGRAM"
                    subtitle="CHANNEL"
                    actionText="JOIN"
                    href="https://t.me/behruz_baxodirov"
                  />
                  
                  <LinkCard 
                    icon={Camera}
                    title="INSTAGRAM"
                    subtitle="LIFESTYLE & CONTENT"
                    actionText="FOLLOW"
                    href="https://www.instagram.com/baxodirov_bekhruz/"
                  />
                  
                  <LinkCard 
                    icon={Code}
                    title="GITHUB"
                    subtitle="OPEN SOURCE REPOS"
                    actionText="VIEW"
                    href="https://github.com/"
                  />
                  
                  <LinkCard 
                    icon={Layers}
                    title="PORTFOLIO"
                    subtitle="MY COMPLETED PROJECTS"
                    actionText="EXPLORE"
                    primary={true}
                    onClick={() => setView('portfolio')}
                  />
                  
                  <LinkCard 
                    icon={Briefcase}
                    title="SERVICES"
                    subtitle="WHAT I OFFER"
                    actionText="BOOK"
                    onClick={() => setIsModalOpen(true)}
                  />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="full-portfolio"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="w-full flex-1"
            >
              <PortfolioSection onBack={() => setView('links')} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default App;
