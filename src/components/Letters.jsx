import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { letters } from '../constants/content';
import { slideUp, styles } from '../styles/styles';

export default function Letters({ setView }) {
  const [currentLetter, setCurrentLetter] = useState(0);

  return (
    <motion.div key="letter" {...slideUp} className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8">
      <button onClick={() => setView('home')} className="absolute top-8 right-8 p-2 bg-white/10 backdrop-blur-lg rounded-full text-white"><X /></button>
      <div className="flex flex-col items-center w-full max-w-md gap-6">
        <div className="relative w-full aspect-[3/4] drop-shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div key={currentLetter} initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }} className="paper-texture absolute inset-0 w-full h-full rounded-3xl p-8 flex flex-col border-b-4 border-black/10 shadow-2xl">
              <div className="paper-lines absolute inset-0 m-8 opacity-40 pointer-events-none" />
              <div className="relative z-10 flex flex-col h-full overflow-y-auto custom-scrollbar pr-2">
                <p className="font-cursive text-3xl text-pink-600 mb-6 font-bold">Dear Sunshine,</p>
                <p className="font-handwritten text-2xl text-gray-800 leading-[32px] whitespace-pre-line">{letters[currentLetter]}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center justify-between w-full px-4 text-white">
          <button onClick={() => setCurrentLetter(prev => (prev - 1 + letters.length) % letters.length)} className={styles.navButton}><ChevronLeft /></button>
          <span className="italic font-bold">{currentLetter + 1} / {letters.length}</span>
          <button onClick={() => setCurrentLetter(prev => (prev + 1) % letters.length)} className={styles.navButton}><ChevronRight /></button>
        </div>
      </div>
    </motion.div>
  );
}