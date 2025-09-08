import React from 'react';

export const VideoBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0">
      {/* Video background */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://cdn.pixabay.com/video/2021/08/24/87262-594206826_large.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      
      {/* Golden overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-gold/10 to-black/80"></div>
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-transparent via-gold/5 to-transparent animate-gentle-pulse"></div>
    </div>
  );
};