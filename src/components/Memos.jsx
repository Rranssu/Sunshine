import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Mic, Play, Pause, Volume2, SkipBack, SkipForward } from 'lucide-react';
import { memos } from '../constants/content';
import { slideUp } from '../styles/styles';

export default function Memos({ setView }) {
  const [currentMemo, setCurrentMemo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const changeMemo = (direction) => {
    setIsPlaying(false);
    if (direction === 'next') setCurrentMemo(prev => (prev + 1) % memos.length);
    else setCurrentMemo(prev => (prev - 1 + memos.length) % memos.length);
  };

  return (
    <motion.div key="memos" {...slideUp} className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-6 text-white text-center">
      <button onClick={() => { setIsPlaying(false); setView('home'); }} className="absolute top-12 left-8 flex items-center gap-2 text-white/70 hover:text-white transition-colors"><ChevronLeft /> Back</button>
      <div className="w-full max-w-md bg-black/40 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 p-8 shadow-2xl flex flex-col items-center">
        <div className="w-20 h-20 bg-pink-500/20 rounded-full flex items-center justify-center mb-6 border border-pink-500/30"><Mic className="text-pink-300 w-10 h-10" /></div>
        <AnimatePresence mode="wait">
          <motion.div key={currentMemo} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <h2 className="text-2xl font-bold mb-1 tracking-tight">{memos[currentMemo].title}</h2>
            <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-8">{memos[currentMemo].date}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-end gap-1.5 h-16 mb-10 px-4">
          {[...Array(20)].map((_, i) => (
            <motion.div key={i} animate={{ height: isPlaying ? [10, 40, 15, 30, 10] : 8 }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.05 }} className="w-1.5 bg-pink-400/50 rounded-full" />
          ))}
        </div>
        <audio ref={audioRef} src={memos[currentMemo].url} onEnded={() => setIsPlaying(false)} />
        <div className="flex items-center gap-8 mb-10 text-white/50">
          <button onClick={() => changeMemo('prev')} className="hover:text-white active:scale-90 transition-all"><SkipBack fill="currentColor" size={28} /></button>
          <button onClick={togglePlay} className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-black shadow-2xl hover:scale-105 active:scale-95 transition-all">
            {isPlaying ? <Pause fill="black" size={32} /> : <Play fill="black" size={32} className="ml-1" />}
          </button>
          <button onClick={() => changeMemo('next')} className="hover:text-white active:scale-90 transition-all"><SkipForward fill="currentColor" size={28} /></button>
        </div>
        <div className="w-full text-left">
           <div className="flex justify-between text-[10px] text-white/40 font-bold uppercase tracking-widest mb-3">
              <div className="flex items-center gap-2"><Volume2 size={12}/> Lossless</div>
              <div>{currentMemo + 1} / {memos.length}</div>
           </div>
           <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div className="h-full bg-white" animate={{ width: isPlaying ? "100%" : "0%" }} transition={{ duration: 60, ease: "linear" }} />
           </div>
        </div>
      </div>
    </motion.div>
  );
}