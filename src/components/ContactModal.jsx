import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';

const ContactModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-cyber-darker/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="relative w-full max-w-lg glass-panel rounded-2xl p-6 md:p-8 border-t border-cyber-coral/50 shadow-neon-coral overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-white/5 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="text-2xl font-bold text-white mb-2">Request Consultation</h2>
            <p className="text-slate-400 text-sm mb-8">
              Book a strategic AI & Marketing breakdown session. Enter your details below.
            </p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-semibold text-cyber-blue mb-1 uppercase tracking-wider">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-cyber-dark/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-cyber-blue mb-1 uppercase tracking-wider">Telegram Username</label>
                <input 
                  type="text" 
                  className="w-full bg-cyber-dark/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue transition-all"
                  placeholder="@username"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-cyber-blue mb-1 uppercase tracking-wider">Project Scope / Details</label>
                <textarea 
                  className="w-full bg-cyber-dark/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue transition-all h-32 resize-none"
                  placeholder="Briefly describe what you're looking to achieve..."
                ></textarea>
              </div>

              <button className="w-full py-4 mt-2 bg-gradient-to-r from-cyber-blue to-cyber-coral rounded-lg font-bold text-white shadow-neon-blue hover:shadow-neon-coral transition-all duration-300 flex items-center justify-center gap-2 group">
                <span>SUBMIT REQUEST</span>
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
