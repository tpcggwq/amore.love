import React, { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';

interface PasswordGateProps {
  onSuccess: () => void;
  showTransition: boolean;
}

const PasswordGate: React.FC<PasswordGateProps> = ({ onSuccess, showTransition }) => {
  const [password, setPassword] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [showError, setShowError] = useState(false);

  const correctPassword = '1';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === correctPassword) {
      setIsUnlocking(true);
      setTimeout(() => {
        onSuccess();
      }, 1000);
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      {/* Rose petal transition overlay */}
      {showTransition && (
        <div className="fixed inset-0 z-50 falling-petals-overlay">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="falling-petal"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      <div className="text-center z-10">
        <div className={`transition-all duration-1000 ${isUnlocking ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}>
          {/* Lock Icon */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              {isUnlocking ? (
                <Unlock className="w-16 h-16 text-rose-gold animate-pulse" />
              ) : (
                <Lock className="w-16 h-16 text-rose-gold" />
              )}
              <div className="absolute inset-0 bg-rose-gold rounded-full opacity-20 animate-ping"></div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-cinzel text-ivory mb-4 tracking-wide">
            Gizli Bahçemiz
          </h1>
          
          <p className="text-rose-gold text-lg mb-8 font-light">
            Kalplerimizin anahtarını gir
          </p>

          {/* Password Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Şifre"
                className={`w-80 px-6 py-4 bg-black/40 border-2 rounded-full text-ivory placeholder-rose-gold/60 focus:outline-none focus:border-rose-gold transition-all duration-300 backdrop-blur-sm ${
                  showError ? 'border-red-400 shake' : 'border-rose-gold/30'
                }`}
              />
              {showError && (
                <p className="text-red-400 text-sm mt-2 animate-bounce">
                  Yanlış şifre, tekrar dene
                </p>
              )}
            </div>
            
            <button
              type="submit"
              className="group relative px-8 py-4 bg-gradient-to-r from-rose-gold to-rose-gold-dark rounded-full text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-rose-gold glow-button"
            >
              <span className="relative z-10">Dünyamıza Gir</span>
              <div className="absolute inset-0 bg-gradient-to-r from-rose-gold-dark to-rose-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>

          <p className="text-rose-gold/60 text-sm mt-8">
          💡 İpucu: çıkma tarihimiz 😊 (1) yaz inceleme olduğu için
          </p>
        </div>
      </div>
    </div>
  );
};

export default PasswordGate;