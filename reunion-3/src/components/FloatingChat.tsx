import React, { useState } from 'react';
import { MessageCircle, Send, Heart } from 'lucide-react';

const FloatingChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; time: string }>>([]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, newMessage]);
      setMessage('');
      
      // Simulate typing indicator
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          text: "Seni kelimelerin ifade edebileceğinden çok daha fazla seviyorum 💕",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      }, 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 h-96 bg-black/40 backdrop-blur-lg rounded-3xl border border-rose-gold/30 shadow-romantic overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-rose-gold/20 to-rose-gold/30 p-4 border-b border-rose-gold/20">
            <h3 className="text-ivory font-semibold flex items-center">
              <Heart className="w-4 h-4 mr-2 text-rose-gold" />
              Aşk Mesajları
            </h3>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 h-64 overflow-y-auto space-y-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-xs rounded-2xl p-3 ${
                  index % 2 === 0
                    ? 'bg-rose-gold/20 ml-auto text-ivory'
                    : 'bg-burgundy/30 mr-auto text-rose-gold'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <p className="text-xs opacity-60 mt-1">{msg.time}</p>
              </div>
            ))}
            
            {isTyping && (
              <div className="bg-burgundy/30 mr-auto max-w-xs rounded-2xl p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-rose-gold rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-rose-gold rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-rose-gold rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-rose-gold/20">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Kalbini dök..."
                className="flex-1 bg-black/30 border border-rose-gold/30 rounded-full px-4 py-2 text-ivory placeholder-rose-gold/60 focus:outline-none focus:border-rose-gold transition-colors duration-300"
              />
              <button
                onClick={handleSendMessage}
                className="p-2 bg-gradient-to-r from-rose-gold to-rose-gold-dark rounded-full text-white hover:scale-110 transition-all duration-300 glow-button"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative w-16 h-16 bg-gradient-to-r from-rose-gold to-rose-gold-dark rounded-full shadow-romantic flex items-center justify-center hover:scale-110 transition-all duration-300 glow-button"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        
        {/* Notification dot */}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">3</span>
        </div>
        
        {/* Pulse animation */}
        <div className="absolute inset-0 bg-rose-gold rounded-full opacity-20 animate-ping"></div>
      </button>
    </div>
  );
};

export default FloatingChat;