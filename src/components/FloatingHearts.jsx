import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const handleTap = (e) => {
      const id = Date.now();
      const newHeart = { id, x: e.clientX, y: e.clientY };
      setHearts((prev) => [...prev, newHeart]);
      setTimeout(() => setHearts((prev) => prev.filter((h) => h.id !== id)), 2000);
    };
    window.addEventListener('mousedown', handleTap);
    return () => window.removeEventListener('mousedown', handleTap);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 1, scale: 0, x: heart.x - 12, y: heart.y - 12 }}
            animate={{ opacity: 0, scale: 3, y: heart.y - 120 }}
            exit={{ opacity: 0 }}
            className="absolute text-pink-400/50 z-50"
          >
            <Heart fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}