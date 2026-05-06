import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { slideUp } from '../styles/styles';

export default function Music({ setView }) {
  return (
    <motion.div key="music" {...slideUp} className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-6 text-white">
      <button onClick={() => setView('home')} className="absolute top-12 left-8 flex items-center gap-2 text-white/70 hover:text-white transition-colors">
        <ChevronLeft /> Back
      </button>
      <div className="w-full max-w-lg bg-black/20 backdrop-blur-3xl p-4 rounded-[2.5rem] border border-white/10 shadow-2xl">
        <iframe 
          className="rounded-[1.5rem]" 
          src="https://open.spotify.com/embed/playlist/1C4Ai9vHEKsKr9dLxgJgvh" 
          width="100%" height="450" frameBorder="0" allowFullScreen="" 
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"
        ></iframe>
      </div>
    </motion.div>
  );
}