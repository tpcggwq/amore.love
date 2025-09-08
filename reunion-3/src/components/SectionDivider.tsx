import React from 'react';

const SectionDivider: React.FC = () => {
  return (
    <div className="relative py-12 flex justify-center">
      <div className="w-64 h-px bg-gradient-to-r from-transparent via-rose-gold to-transparent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-slide-glow"></div>
      </div>
      
      {/* Decorative heart */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-black flex items-center justify-center rounded-full border border-rose-gold/30">
        <div className="w-3 h-3 bg-rose-gold rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default SectionDivider;