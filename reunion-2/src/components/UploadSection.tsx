import React, { useState } from 'react';
import { Camera, Video, Heart } from 'lucide-react';

export const UploadSection: React.FC = () => {
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);

  const handlePhotoUpload = () => {
    setUploadingPhoto(true);
    // Simulate upload
    setTimeout(() => setUploadingPhoto(false), 2000);
  };

  const handleVideoUpload = () => {
    setUploadingVideo(true);
    // Simulate upload
    setTimeout(() => setUploadingVideo(false), 2000);
  };

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-playfair text-5xl text-gold mb-6 animate-golden-glow">
            Anlarımıza Bir Göz Atalım
          </h2>
          <p className="font-lato text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Aşk hikayemizin büyüsünü değerli fotoğraflar ve videolarla koruyalım.
          </p>
        </div>
        
        {/* Upload cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Photo upload card */}
          <div className="upload-card group">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            
            <div className="relative z-10 p-8 text-center space-y-6">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse-glow opacity-0 group-hover:opacity-100">
                  <Camera className="w-16 h-16 text-gold mx-auto" />
                </div>
                <Camera className="w-16 h-16 text-gold mx-auto relative z-10 transition-transform duration-300 group-hover:scale-110" />
              </div>
              
              <h3 className="font-playfair text-2xl text-gold">
                Fotoğraf Paylaş
              </h3>
              <p className="font-lato text-gray-300 leading-relaxed">
                Hikayemizi anlatan güzel anları yükleyin
              </p>
              
              <button
                onClick={handlePhotoUpload}
                disabled={uploadingPhoto}
                className="w-full px-6 py-4 bg-gradient-to-r from-gold to-yellow-600 text-black font-semibold rounded-lg hover:from-yellow-400 hover:to-gold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-gold/30 font-lato golden-shine disabled:opacity-50"
              >
                {uploadingPhoto ? (
                  <span className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Yükleniyor...</span>
                  </span>
                ) : (
                  'Fotoğraf Seç'
                )}
              </button>
            </div>
          </div>
          
          {/* Video upload card */}
          <div className="upload-card group">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            
            <div className="relative z-10 p-8 text-center space-y-6">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse-glow opacity-0 group-hover:opacity-100">
                  <Video className="w-16 h-16 text-gold mx-auto" />
                </div>
                <Video className="w-16 h-16 text-gold mx-auto relative z-10 transition-transform duration-300 group-hover:scale-110" />
              </div>
              
              <h3 className="font-playfair text-2xl text-gold">
                Video Paylaş
              </h3>
              <p className="font-lato text-gray-300 leading-relaxed">
                Değerli zamanımızın hareketli anılarını yakalayın
              </p>
              
              <button
                onClick={handleVideoUpload}
                disabled={uploadingVideo}
                className="w-full px-6 py-4 bg-gradient-to-r from-gold to-yellow-600 text-black font-semibold rounded-lg hover:from-yellow-400 hover:to-gold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-gold/30 font-lato golden-shine disabled:opacity-50"
              >
                {uploadingVideo ? (
                  <span className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Yükleniyor...</span>
                  </span>
                ) : (
                  'Video Seç'
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Love quote section */}
        <div className="text-center mt-20 animate-fade-in-up">
          <Heart className="w-8 h-8 text-gold mx-auto mb-4 animate-pulse-glow" />
          <p className="font-playfair text-xl text-gold/80 italic max-w-2xl mx-auto">
            "Her resim bir hikaye anlatır, ama bizimki şimdiye kadar yazılmış en büyük aşk hikayesini anlatır"
          </p>
        </div>
      </div>
    </section>
  );
};