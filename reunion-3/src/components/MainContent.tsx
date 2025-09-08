import React, { useEffect, useState } from 'react';
import ParticleBackground from './ParticleBackground';
import AnimatedHeart from './AnimatedHeart';
import UploadSection from './UploadSection';
import SectionDivider from './SectionDivider';

const MainContent: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative">
        <div 
          className="text-center z-10 animate-fade-in"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
          <AnimatedHeart />
          <h1 className="text-5xl md:text-7xl font-cinzel text-ivory mb-6 tracking-wide animate-bounce-in">
            Sonsuza Dek Birlikte
          </h1>
          <p className="text-xl text-rose-gold font-light max-w-2xl mx-auto leading-relaxed">
            Aşk hikayemizin geliştiği, gece gökyüzündeki yıldızlar gibi parlayan anların yakalandığı bir sığınak
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Memory Upload Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-cinzel text-ivory text-center mb-4 animate-bounce-in">
            Değerli Anılarımız
          </h2>
          <p className="text-rose-gold text-center mb-12 text-lg">
            Kalplerimizi çarptıran anları paylaş
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <UploadSection 
              type="photo" 
              title=""
              description=""
            />
            <UploadSection 
              type="video" 
              title=""
              description=""
            />
            <UploadSection 
              type="photo" 
              title=""
              description=""
            />
            <UploadSection 
              type="video" 
              title=""
              description=""
            />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Love Notes Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-cinzel text-ivory mb-8 animate-bounce-in">
            Kalpten Gelen Sözler
          </h2>
          
          <div className="max-w-2xl mx-auto bg-black/30 backdrop-blur-sm rounded-3xl p-8 border border-rose-gold/20 shadow-romantic">
            <div className="text-center">
              <p className="text-ivory text-lg mb-4">Aşk Mesajları</p>
              <p className="text-rose-gold/60 text-sm">    </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Footer */}
      <footer className="py-12 text-center relative z-10">
        <p className="text-rose-gold/60 font-light">
          "Tüm dünyada, senin kalbin gibi bir kalp yok benim için. Tüm dünyada, senin için benim aşkım gibi bir aşk yok."
        </p>
        <p className="text-rose-gold/40 text-sm mt-4">
          — Maya Angelou
        </p>
      </footer>
    </div>
  );
};

export default MainContent;