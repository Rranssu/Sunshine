import React from 'react';
import { motion } from 'framer-motion';
import { Music, Heart, Image as ImageIcon, Mic, Cake } from 'lucide-react';
import CountdownBox from './CountdownBox';
import { styles } from '../styles/styles';

export default function Home({ setView, timeLeft, isBirthday }) {
  return (
    <motion.main 
      initial={{ opacity: 0, scale: 0.9 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 1.1 }} 
      className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center"
    >
      <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
        A website for my <br />
        <span className="font-cursive text-8xl md:text-9xl text-pink-100 block py-4 -rotate-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
          Sunshine
        </span>
      </h1>

      <div className="mb-12">
        {isBirthday ? (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white/20 backdrop-blur-xl border border-white/30 px-8 py-4 rounded-3xl flex items-center gap-3 shadow-2xl">
            <Cake className="text-pink-300 w-8 h-8 animate-bounce" />
            <span className="text-white text-2xl font-bold italic">Happy Birthday, My Love!</span>
          </motion.div>
        ) : (
          <div className="flex gap-3 md:gap-4 justify-center items-center">
            <CountdownBox value={timeLeft.days} label="Days" />
            <CountdownBox value={timeLeft.hours} label="Hrs" />
            <CountdownBox value={timeLeft.minutes} label="Min" />
            <CountdownBox value={timeLeft.seconds} label="Sec" />
          </div>
        )}
        {!isBirthday && <p className="text-white/60 text-sm mt-4 font-semibold tracking-widest uppercase">Countdown to May 14</p>}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        <button onClick={() => setView('music')} className={styles.glassButton}><Music /><span className="text-[10px] font-bold uppercase tracking-widest">Music</span></button>
        <button onClick={() => setView('letter')} className={styles.glassButton}><Heart /><span className="text-[10px] font-bold uppercase tracking-widest">Letter</span></button>
        <button onClick={() => setView('photos')} className={styles.glassButton}><ImageIcon /><span className="text-[10px] font-bold uppercase tracking-widest">Photos</span></button>
        <button onClick={() => setView('memos')} className={styles.glassButton}><Mic /><span className="text-[10px] font-bold uppercase tracking-widest">Memos</span></button>
      </div>
    </motion.main>
  );
}