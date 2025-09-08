import React from 'react';
import { MessageBar } from './MessageBar';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6">
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
        {/* Main headline */}
        <h1 className="font-playfair text-6xl md:text-8xl text-gold leading-tight animate-golden-glow">
          Sonsuza
          <span className="block text-white font-light italic">
            Dek
          </span>
        </h1>
        
        {/* Elegant subtitle */}
        <p className="font-lato text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed animate-fade-in-delay">
          Aşk hikayelerinin yıldız ışığında yazıldığı ve anıların sonsuz hazinelere dönüştüğü yer
        </p>
        
        {/* Animated divider */}
        <div className="flex items-center justify-center space-x-4 py-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent w-24 animate-expand"></div>
          <div className="w-3 h-3 bg-gold rounded-full animate-pulse-glow"></div>
          <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent w-24 animate-expand-delay"></div>
        </div>
        
        {/* Romantic quote */}
        <blockquote className="font-playfair text-lg text-gold/80 italic max-w-lg mx-auto animate-fade-in-delay-2">
          "Gözlerinde evimi buldum. Kalbinde aşkımı buldum."
        </blockquote>
        
        {/* Message Bar - Added below the quote */}
        <div className="mt-12">
          <MessageBar />
        </div>
      </div>
    </section>
  );
};