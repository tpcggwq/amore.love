import React, { useState, useEffect } from 'react';
import { PasswordGate } from './components/PasswordGate';
import { VideoBackground } from './components/VideoBackground';
import { ParticleEffect } from './components/ParticleEffect';
import { HeroSection } from './components/HeroSection';
import { UploadSection } from './components/UploadSection';
import { ContentSection } from './components/ContentSection';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Load Google Fonts
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Update page title
    document.title = 'Sonsuza Dek & Her Zaman';
  }, []);

  const handleUnlock = () => {
    setIsUnlocked(true);
    setTimeout(() => {
      setShowContent(true);
    }, 500);
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Password gate */}
      {!isUnlocked && <PasswordGate onUnlock={handleUnlock} />}
      
      {/* Main content */}
      {showContent && (
        <>
          {/* Video background */}
          <VideoBackground />
          
          {/* Particle effects */}
          <ParticleEffect />
          
          {/* Main content */}
          <div className="relative z-20">
            <HeroSection />
            <ContentSection />
            <UploadSection />
          </div>
        </>
      )}
    </div>
  );
}

export default App;