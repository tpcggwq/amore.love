import React, { useState } from 'react';
import PasswordGate from './components/PasswordGate';
import MainContent from './components/MainContent';
import './styles/animations.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showTransition, setShowTransition] = useState(false);

  const handlePasswordSuccess = () => {
    setShowTransition(true);
    setTimeout(() => {
      setIsAuthenticated(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-burgundy via-burgundy-dark to-black overflow-hidden">
      {!isAuthenticated ? (
        <PasswordGate 
          onSuccess={handlePasswordSuccess} 
          showTransition={showTransition}
        />
      ) : (
        <MainContent />
      )}
    </div>
  );
}

export default App;