import React, { useState } from 'react';
import { Music, Heart, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// 1. ADD YOUR PHOTO LINKS HERE
// You can use local paths like "/src/assets/photo1.jpg" or web links
const photos = [
  { url: "/1.jpg", caption: "The Best Photo in Exitence" },
  { url: "/2.jpg", caption: "Cutie Hello Kitty" },
  { url: "/7.jpg", caption: "Lover Girl ug atake" },
  { url: "/3.jpg", caption: "The Wink is imaculate" },
  { url: "/9.jpg", caption: "the blue PJ is perfect" },
  { url: "/8.jpg", caption: "Nautgan nko" },
  { url: "/16.JPG", caption: "Cute candid pic of you" },
  { url: "/17.jpg", caption: "Perfect pose Perfect angle" },
  { url: "/18.jpg", caption: "Body is TEA (Samot Nautgan najud ko)" },
  { url: "/13.JPG", caption: "Jaw Dropping" },
];

const letters = [
  "All of my unspoken thoughts about her are in this website… so, I hope you like it, babe. Though… am I even allowed to call you that?",
  "At first, I wasn’t even sure if I should go for her. I kept second-guessing myself, wondering if I was ready, if this was something real, or if I was just getting carried away.",
  "I tried to act normal, to keep my distance a little… but somehow, she kept pulling me in without even trying.",
  "I met this eccentric girl not in person, but online. And I have to say, there’s something about her that feels different.",
  "It wasn’t loud or overwhelming… it was quiet, steady, and real in a way I didn’t expect.",
  "Distance has been one of the challenges I face in this relationship, but somehow, whenever we’re on a call, it feels like I’m right there beside her.",
  "Like the space between us doesn’t even matter for a moment.",
  "And slowly, without me even noticing when it happened, I stopped questioning everything. I stopped holding back. I just… fell.",
  "From this day on, I can say it with certainty I’m in love with her.",
  "The world feels different with her. Not the kind of love that makes your heart race, but…",
  "The kind that quietly stays. The kind of love that feels like peace.",
  "The kind that doesn’t need anything fancy just something real, something genuine.",
  "And to this girl, I want to say one thing:",
  "I swear, for the rest of my life, if I ever lose her, it will be my fault.",
  "I’ll do everything I can to take care of her and give her all that I have to offer.",
  "Not because I have to, but because I want to—because she means that much to me.",
  "A month has already passed, huh?",
  "I just want to say thank you for staying the same.",
  "For being patient with me, for understanding me, and for choosing to stay.",
  "I know it hasn’t been that long, but still… it amazes me.",
  "Because somehow, in such a short time, you’ve become someone I can’t imagine my days without.",
  "And now, there’s no more hesitation in me. No more doubts.",
  "I didn’t just fall for you…",
  "I chose you.",
  "And I’ll keep choosing you, every single day."
];

function App() {
  const [view, setView] = useState('home'); 
  const [currentLetter, setCurrentLetter] = useState(0);
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const nextLetter = () => setCurrentLetter((prev) => (prev + 1) % letters.length);
  const prevLetter = () => setCurrentLetter((prev) => (prev - 1 + letters.length) % letters.length);

  const nextPhoto = () => setCurrentPhoto((prev) => (prev + 1) % photos.length);
  const prevPhoto = () => setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length);

  const slideUp = {
    initial: { y: "100%" },
    animate: { y: 0 },
    exit: { y: "100%" },
    transition: { type: "spring", damping: 30, stiffness: 250 }
  };

  return (
    <div className="apple-bg animate-gradient-slow relative min-h-screen w-full overflow-hidden font-sans">
      <div className="absolute inset-0 bg-black/15 backdrop-blur-[2px]" />

      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.main
            key="home"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-12 drop-shadow-lg">
              A website for my <br />
              <span className="font-cursive text-8xl md:text-9xl text-pink-100 block py-4 -rotate-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                Sunshine
              </span>
            </h1>

            {/* THREE BUTTONS GRID */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={() => setView('music')} className="group flex items-center gap-3 px-8 py-4 bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/20 rounded-2xl transition-all duration-500 transform hover:scale-105 active:scale-95 text-white">
                <Music className="w-5 h-5" />
                <span className="font-medium">Music</span>
              </button>

              <button onClick={() => setView('letter')} className="group flex items-center gap-3 px-8 py-4 bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/20 rounded-2xl transition-all duration-500 transform hover:scale-105 active:scale-95 text-white">
                <Heart className="w-5 h-5 fill-white/10 group-hover:fill-white" />
                <span className="font-medium">Letter</span>
              </button>

              <button onClick={() => setView('photos')} className="group flex items-center gap-3 px-8 py-4 bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/20 rounded-2xl transition-all duration-500 transform hover:scale-105 active:scale-95 text-white">
                <ImageIcon className="w-5 h-5" />
                <span className="font-medium">Photos</span>
              </button>
            </div>
          </motion.main>
        )}

        {view === 'music' && (
          <motion.div key="music" {...slideUp} className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-6">
            <button onClick={() => setView('home')} className="absolute top-12 left-8 flex items-center gap-2 text-white/70 hover:text-white transition-colors"><ChevronLeft /> Back</button>
            <div className="w-full max-w-lg bg-black/20 backdrop-blur-3xl p-4 rounded-[2.5rem] border border-white/10 shadow-2xl">
              <iframe className="rounded-[1.5rem]" src="https://open.spotify.com/embed/playlist/1C4Ai9vHEKsKr9dLxgJgvh" width="100%" height="450" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
          </motion.div>
        )}

        {/* PHOTO VIEW */}
        {view === 'photos' && (
          <motion.div key="photos" {...slideUp} className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8">
            <button onClick={() => setView('home')} className="absolute top-8 right-8 p-2 bg-white/10 backdrop-blur-lg rounded-full text-white hover:bg-white/20 z-30"><X /></button>
            
            <div className="flex flex-col items-center w-full max-w-md gap-6">
              <div className="relative w-full aspect-[4/5] bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.div key={currentPhoto} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className="w-full h-full relative">
                    <img src={photos[currentPhoto].url} alt="Sunshine" className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                      <p className="text-white font-medium text-lg italic text-center drop-shadow-md">{photos[currentPhoto].caption}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* PHOTO NAV ARROWS */}
              <div className="flex items-center justify-between w-full px-4">
                <button onClick={prevPhoto} className="p-4 bg-white/15 backdrop-blur-lg rounded-full text-white border border-white/20 active:scale-90"><ChevronLeft className="w-8 h-8" /></button>
                <div className="flex flex-col items-center">
                  <span className="text-white font-medium italic text-lg mb-1">{currentPhoto + 1} / {photos.length}</span>
                  <div className="flex gap-1.5">{photos.map((_, i) => (<div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === currentPhoto ? 'w-4 bg-white' : 'w-1.5 bg-white/30'}`} />))}</div>
                </div>
                <button onClick={nextPhoto} className="p-4 bg-white/15 backdrop-blur-lg rounded-full text-white border border-white/20 active:scale-90"><ChevronRight className="w-8 h-8" /></button>
              </div>
            </div>
          </motion.div>
        )}

        {/* LETTER VIEW */}
        {view === 'letter' && (
          <motion.div key="letter" {...slideUp} className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8">
            <button onClick={() => setView('home')} className="absolute top-8 right-8 p-2 bg-white/10 backdrop-blur-lg rounded-full text-white hover:bg-white/20 z-30"><X /></button>
            <div className="flex flex-col items-center w-full max-w-md gap-6">
              <div className="relative w-full aspect-[3/4] drop-shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.div key={currentLetter} initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }} transition={{ duration: 0.3 }} className="paper-texture absolute inset-0 w-full h-full rounded-3xl p-8 flex flex-col border-b-4 border-black/10">
                    <div className="paper-lines absolute inset-0 m-8 opacity-40 pointer-events-none" />
                    <div className="relative z-10 flex flex-col h-full">
                      <p className="font-cursive text-3xl text-pink-600 mb-6">Dear Sunshine,</p>
                      <p className="font-handwritten text-2xl text-gray-800 leading-[32px] flex-grow">{letters[currentLetter]}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between w-full px-4">
                <button onClick={prevLetter} className="p-4 bg-white/15 backdrop-blur-lg rounded-full text-white border border-white/20 active:scale-90"><ChevronLeft className="w-8 h-8" /></button>
                <div className="flex flex-col items-center">
                  <span className="text-white font-medium italic text-lg mb-1">{currentLetter + 1} / {letters.length}</span>
                  <div className="flex gap-1.5">{letters.map((_, i) => (<div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === currentLetter ? 'w-4 bg-white' : 'w-1.5 bg-white/30'}`} />))}</div>
                </div>
                <button onClick={nextLetter} className="p-4 bg-white/15 backdrop-blur-lg rounded-full text-white border border-white/20 active:scale-90"><ChevronRight className="w-8 h-8" /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;