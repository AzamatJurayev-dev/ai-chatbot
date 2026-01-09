import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { ChatInterface } from './components/ChatInterface';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; avatar: string } | null>(null);

  useEffect(() => {
    // Check if user is already logged in (localStorage)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleSignIn = (provider: string) => {
    // Mock sign-in - in production, this would integrate with real auth
    const mockUser = {
      name: provider === 'google' ? 'Demo User' : 'Apple User',
      email: `user@${provider}.com`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(mockUser));
    setShowAuthModal(false);
  };

  const handleSignOut = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    localStorage.removeItem('chatHistory');
  };

  const handleStartChatting = () => {
    if (isAuthenticated) {
      // Already authenticated, nothing to do
      return;
    }
    setShowAuthModal(true);
  };

  if (isAuthenticated && user) {
    return <ChatInterface user={user} onSignOut={handleSignOut} />;
  }

  return (
    <>
      <LandingPage onStartChatting={handleStartChatting} />
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
          onSignIn={handleSignIn}
        />
      )}
    </>
  );
}
