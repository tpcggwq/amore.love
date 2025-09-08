import React from 'react';
import { Sparkles, Crown, Star, Heart, Camera } from 'lucide-react';

export const ContentSection: React.FC = () => {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Love story section */}
        <div className="text-center animate-fade-in-up">
          <div className="flex items-center justify-center mb-8">
            <Sparkles className="w-8 h-8 text-gold animate-pulse-glow" />
            <h2 className="font-playfair text-4xl md:text-5xl text-gold mx-6">
              Aşk Hikayemiz
            </h2>
            <Sparkles className="w-8 h-8 text-gold animate-pulse-glow" />
          </div>
          
          <p className="font-lato text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed mb-12">
            Milyarlarca insanın dünyasında, kalplerimiz zaman ve mekan boyunca birbirini buldu. 
            Paylaştığımız her an, aşkımızın dokusuna altın bir iplik ekliyor, 
            sonsuza dek parlayacak bir başyapıt yaratıyor.
          </p>
          
          {/* Timeline elements */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="group">
              <div className="bg-charcoal/50 backdrop-blur-lg border border-gold/20 rounded-2xl p-8 hover:border-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/20 golden-shine">
                <Crown className="w-12 h-12 text-gold mx-auto mb-4 group-hover:animate-bounce" />
                <h3 className="font-playfair text-xl text-gold mb-2">İlk Bakış</h3>
                <p className="font-lato text-gray-300">Gözlerimiz buluştuğu an, zaman durdu</p>
              </div>
            </div>
            
            <div className="group">
              <div className="bg-charcoal/50 backdrop-blur-lg border border-gold/20 rounded-2xl p-8 hover:border-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/20 golden-shine">
                <Heart className="w-12 h-12 text-gold mx-auto mb-4 group-hover:animate-pulse" />
                <h3 className="font-playfair text-xl text-gold mb-2">İlk Öpücük</h3>
                <p className="font-lato text-gray-300">Ruhlarımız birbirini tanıdığında</p>
              </div>
            </div>
            
            <div className="group">
              <div className="bg-charcoal/50 backdrop-blur-lg border border-gold/20 rounded-2xl p-8 hover:border-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/20 golden-shine">
                <Star className="w-12 h-12 text-gold mx-auto mb-4 group-hover:animate-spin" />
                <h3 className="font-playfair text-xl text-gold mb-2">Sonsuza Dek</h3>
                <p className="font-lato text-gray-300">Asla solmayacak sözümüz</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Gallery preview section */}
        <div className="text-center animate-fade-in-up">
          <h2 className="font-playfair text-4xl text-gold mb-12 animate-golden-glow">
            Değerli Anılar
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Placeholder for uploaded content */}
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-square bg-charcoal/30 backdrop-blur-lg border border-gold/20 rounded-2xl flex items-center justify-center hover:border-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/20 golden-shine group"
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto group-hover:bg-gold/30 transition-colors duration-300">
                    <Camera className="w-8 h-8 text-gold" />
                  </div>
                  <p className="font-lato text-gray-400 text-sm">
                    Anılarınızı bekliyor
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};