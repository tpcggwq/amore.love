import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface PasswordGateProps {
  onUnlock: () => void;
}

export const PasswordGate: React.FC<PasswordGateProps> = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1') {
      setIsUnlocking(true);
      setTimeout(() => {
        onUnlock();
      }, 2000);
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
      
    }
  };


  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-2000 ${isUnlocking ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
      
      {/* Shimmer effect during unlock */}
      {isUnlocking && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold to-transparent animate-shimmer"></div>
      )}
      
      <div className="relative z-10 text-center max-w-md mx-auto px-6">
        {/* Glowing lock icon */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 animate-pulse-glow">
            <Lock className="w-20 h-20 text-gold mx-auto filter drop-shadow-2xl" />
          </div>
          <Lock className="w-20 h-20 text-gold mx-auto relative z-10" />
        </div>
        
        <h1 className="font-playfair text-4xl text-gold mb-2 animate-fade-in">
          Sırrı Girin
        </h1>
        <p className="text-gray-300 mb-8 font-lato animate-fade-in-delay">
          Romantik sığınağı açın
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-6 py-4 bg-charcoal border-2 ${showError ? 'border-red-500' : 'border-gold/30'} rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gold transition-all duration-300 font-lato`}
              placeholder="Şifreyi girin..."
            />
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
          
          {showError && (
            <p className="text-red-400 text-sm animate-shake font-lato">
              💡 İpucu: çıkma tarihimiz 😊 (1) yaz inceleme olduğu için
            </p>
          )}
          
          <button
            type="submit"
            className="w-full px-8 py-4 bg-gradient-to-r from-gold to-yellow-600 font-semibold rounded-lg hover:from-yellow-400 hover:to-gold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-gold/50 font-lato golden-shine"
            style={{ color: '#D4AF37' }}
          >
            {isUnlocking ? 'Açılıyor...' : 'Gir'}
          </button>
        </form>
        
        <p className="text-gray-500 text-xs mt-6 font-lato">
          💡 İpucu: çıkma tarihimiz 😊 (1) yaz inceleme olduğu için
        </p>
      </div>
    </div>
  );
};