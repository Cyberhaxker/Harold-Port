import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, X } from 'lucide-react';

const SpotifyPlayer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-[9999] flex flex-col items-start">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -20, y: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -20, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="mb-4 overflow-hidden rounded-2xl border border-white/10 bg-[#192540]/80 backdrop-blur-2xl shadow-[0_0_50px_-12px_rgba(115,255,227,0.3)] w-[300px] h-[380px]"
          >
            <div className="flex items-center justify-between p-3 border-b border-white/5 bg-white/5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1 items-end h-3">
                  <motion.div 
                    animate={{ height: [4, 12, 8, 12, 4] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="w-1 bg-[#73ffe3] rounded-full" 
                  />
                  <motion.div 
                    animate={{ height: [8, 4, 12, 4, 8] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-1 bg-[#73ffe3] rounded-full" 
                  />
                  <motion.div 
                    animate={{ height: [12, 8, 4, 8, 12] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                    className="w-1 bg-[#73ffe3] rounded-full" 
                  />
                </div>
                <span className="text-xs font-mono font-bold text-[#73ffe3] uppercase tracking-widest ml-1">Now Playing: Mhuka Huru</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors group"
              >
                <X className="w-4 h-4 text-white/60 group-hover:text-[#73ffe3]" />
              </button>
            </div>
            <div className="p-0 bg-[#121212]">
                <iframe
                title="Spotify Player"
                src="https://open.spotify.com/embed/track/5WV5G7UaYTFo0oPL4SXYe6?utm_source=generator&theme=0"
                width="100%"
                height="327"
                frameBorder="0"
                allowFullScreen=""
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="opacity-90 hover:opacity-100 transition-opacity"
                ></iframe>
            </div>
            <div className="px-4 py-2 bg-black/40 flex items-center justify-center">
                 <p className="text-[10px] font-mono text-white/40 tracking-tighter">CONNECTED TO SPOTIFY API V1.0</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05, x: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 px-5 py-3 rounded-full border shadow-2xl transition-all duration-500 group ${
          isOpen 
            ? 'bg-[#73ffe3] text-[#060e20] border-[#73ffe3]' 
            : 'bg-[#192540]/40 text-[#73ffe3] border-[#73ffe3]/30 backdrop-blur-md hover:border-[#73ffe3]/60'
        }`}
      >
        <div className="relative">
          <motion.div
            animate={isOpen ? { rotate: 360 } : { rotate: 0 }}
            transition={isOpen ? { repeat: Infinity, duration: 3, ease: "linear" } : { duration: 0.5 }}
          >
            <Music className={`w-5 h-5 ${!isOpen && 'group-hover:animate-bounce'}`} />
          </motion.div>
          {!isOpen && (
             <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#ac89ff] rounded-full">
                <span className="absolute inset-0 rounded-full bg-[#ac89ff] animate-ping opacity-75"></span>
             </span>
          )}
        </div>
        <span className="text-xs font-black font-mono tracking-widest uppercase">
          {isOpen ? 'Minimize' : 'Play Music'}
        </span>
      </motion.button>
    </div>
  );
};

export default SpotifyPlayer;
