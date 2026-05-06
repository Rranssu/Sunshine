import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { photos } from '../constants/content';
import { slideUp, styles } from '../styles/styles';

export default function Photos({ setView }) {
  const [currentPhoto, setCurrentPhoto] = useState(0);

  return (
    <motion.div key="photos" {...slideUp} className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 text-white">
      <button onClick={() => setView('home')} className="absolute top-8 right-8 p-2 bg-white/10 backdrop-blur-lg rounded-full"><X /></button>
      <div className="flex flex-col items-center w-full max-w-md gap-6">
        <div className="relative w-full aspect-[4/5] bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div key={currentPhoto} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className="w-full h-full relative">
              <img src={photos[currentPhoto].url} alt="Sunshine" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white font-medium italic text-center">{photos[currentPhoto].caption}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center justify-between w-full px-4">
          <button onClick={() => setCurrentPhoto(prev => (prev - 1 + photos.length) % photos.length)} className={styles.navButton}><ChevronLeft /></button>
          <span className="italic font-bold">{currentPhoto + 1} / {photos.length}</span>
          <button onClick={() => setCurrentPhoto(prev => (prev + 1) % photos.length)} className={styles.navButton}><ChevronRight /></button>
        </div>
      </div>
    </motion.div>
  );
}