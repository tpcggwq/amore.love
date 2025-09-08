import React, { useState } from 'react';
import { Image, Video } from 'lucide-react';

interface UploadSectionProps {
  type: 'photo' | 'video';
  title: string;
  description: string;
}

const UploadSection: React.FC<UploadSectionProps> = ({ type, title, description }) => {
  const [mediaContent, setMediaContent] = useState<string | null>(null);

  return (
    <div className="animate-bounce-in">
      <div className="group relative bg-black/30 backdrop-blur-sm rounded-3xl p-8 border-2 border-rose-gold/20 transition-all duration-300 hover:border-rose-gold hover:shadow-romantic-glow">
        {/* Container Icon */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-gold/20 rounded-full mb-4 group-hover:bg-rose-gold/30 transition-colors duration-300">
            {type === 'photo' ? (
              <Image className="w-8 h-8 text-rose-gold" />
            ) : (
              <Video className="w-8 h-8 text-rose-gold" />
            )}
          </div>
          
          <h3 className="text-2xl font-cinzel text-ivory mb-2">{title}</h3>
          <p className="text-rose-gold/80 text-sm">{description}</p>
        </div>

        {/* Media Display Area */}
        <div className="border-2 border-dashed border-rose-gold/30 rounded-2xl p-8 text-center hover:border-rose-gold/60 transition-colors duration-300 min-h-[200px] flex items-center justify-center">
          {mediaContent ? (
            <div className="w-full">
              {type === 'photo' ? (
                <img 
                  src={mediaContent} 
                  alt={title}
                  className="max-w-full max-h-48 mx-auto rounded-lg shadow-lg"
                />
              ) : (
                <video 
                  src={mediaContent} 
                  controls
                  className="max-w-full max-h-48 mx-auto rounded-lg shadow-lg"
                >
                  Tarayıcınız video oynatmayı desteklemiyor.
                </video>
              )}
              <button 
                onClick={() => setMediaContent(null)}
                className="mt-3 px-4 py-2 bg-rose-gold/20 text-rose-gold rounded-full hover:bg-rose-gold/30 transition-colors duration-300"
              >
                Kaldır
              </button>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-ivory mb-2">{type === 'photo' ? 'Fotoğraf' : 'Video'} Container'ı</p>
              <p className="text-rose-gold/60 text-sm">      </p>
              <p className="text-rose-gold/40 text-xs mt-2">
                setMediaContent('dosya_yolu') ile ekleyin
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadSection;