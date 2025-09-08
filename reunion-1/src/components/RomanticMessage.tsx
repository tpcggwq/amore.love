import React from 'react';

interface RomanticMessageProps {
  isAuthenticated: boolean;
}

const RomanticMessage: React.FC<RomanticMessageProps> = ({ isAuthenticated }) => {
  if (!isAuthenticated) return null;

  const message = `buraya mesajınız gelicek`;

  const sentences = message.split(/(?<=[.!?])\s+/).filter(s => s.trim());

  return (
    <div className="relative z-20 w-full px-6 py-10 animate-fade-in font-[Poppins]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 bg-clip-text text-transparent mb-6 leading-tight tracking-wide">
            Sana Özel Mesajım 💕
          </h1>
          <div className="w-40 h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 mx-auto rounded-full shadow-lg"></div>
        </div>

        {/* ✨ Çerçeveli mesaj kutusu */}
        <div
          className="relative p-12 rounded-2xl shadow-xl"
          style={{
            border: "4px solid transparent",
            borderImage: "linear-gradient(135deg, #FFD700, #FFB347, #FFD700) 1",
          }}
        >
          <div className="prose prose-xl max-w-none text-gray-900 leading-relaxed font-bold tracking-wide">
            <div className="space-y-8 text-justify">
              {sentences.map((sentence, index) => (
                <p
                  key={index}
                  className="animate-fade-in-up hover:text-black transition-colors duration-300"
                  style={{
                    animationDelay: `${index * 0.12}s`,
                    lineHeight: "1.9",
                  }}
                >
                  {sentence.trim()}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 text-white px-10 py-5 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <span className="text-lg">Sonsuza kadar seninle</span>
            <span className="text-2xl animate-pulse">💖</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RomanticMessage;
