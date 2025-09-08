import React from 'react';
import { Heart } from 'lucide-react';

export const MessageBar: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Message container */}
      <div className="bg-charcoal/90 backdrop-blur-lg border border-gold/30 rounded-2xl p-6 shadow-2xl shadow-gold/20 animate-float">
        <div className="text-center">
          {/* Container title */}
          <h3 className="font-playfair text-2xl text-gold mb-3">
            Aşk Mektubu
          </h3>
          
          {/* Container description */}
          <p className="font-lato text-gray-300 text-lg">
            Buraya mesajınız gelicektir.
          </p>
          
          {/* Decorative elements */}
          <div className="flex items-center justify-center space-x-4 mt-4">
            <div className="w-2 h-2 bg-gold rounded-full animate-pulse-glow"></div>
            <div className="w-2 h-2 bg-gold rounded-full animate-pulse-glow" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-gold rounded-full animate-pulse-glow" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
        
        {/* Heart decoration */}
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
          <Heart className="w-4 h-4 text-gold animate-pulse-glow" />
        </div>
      </div>
    </div>
  );
};