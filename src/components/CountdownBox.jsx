import React from 'react';

export default function CountdownBox({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      {/* Glassmorphism Box */}
      <div className="bg-white/15 backdrop-blur-lg border border-white/20 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shadow-lg">
        <span className="text-white text-2xl md:text-3xl font-bold leading-none">
          {value}
        </span>
      </div>
      {/* Label under the box */}
      <span className="text-white/70 text-[10px] md:text-xs uppercase mt-2 font-bold tracking-wider">
        {label}
      </span>
    </div>
  );
}