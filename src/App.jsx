import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import FloatingHearts from './components/FloatingHearts';
import Home from './components/Home';
import Music from './components/Music';
import Photos from './components/Photos';
import Letters from './components/Letters';
import Memos from './components/Memos';

export default function App() {
  const [view, setView] = useState('home');
  const [isBirthday, setIsBirthday] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculate = () => {
      const now = new Date();
      let targetDate = new Date(now.getFullYear(), 4, 14); // May 14
      if (now > targetDate && now.getDate() !== 14) targetDate.setFullYear(targetDate.getFullYear() + 1);
      const diff = targetDate - now;

      if (now.getMonth() === 4 && now.getDate() === 14) setIsBirthday(true);
      else {
        setIsBirthday(false);
        setTimeLeft({
          days: Math.floor(diff / 864e5),
          hours: Math.floor((diff / 36e5) % 24),
          minutes: Math.floor((diff / 6e4) % 60),
          seconds: Math.floor((diff / 1e3) % 60)
        });
      }
    };
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="apple-bg animate-gradient-slow relative min-h-screen w-full overflow-hidden font-sans">
      <FloatingHearts />
      <div className="absolute inset-0 bg-black/15 backdrop-blur-[2px] pointer-events-none" />
      <AnimatePresence mode="wait">
        {view === 'home' && <Home key="h" setView={setView} isBirthday={isBirthday} timeLeft={timeLeft} />}
        {view === 'music' && <Music key="m" setView={setView} />}
        {view === 'photos' && <Photos key="p" setView={setView} />}
        {view === 'letter' && <Letters key="l" setView={setView} />}
        {view === 'memos' && <Memos key="mo" setView={setView} />}
      </AnimatePresence>
    </div>
  );
}