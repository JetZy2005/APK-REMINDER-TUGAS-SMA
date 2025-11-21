import React, { useState, useCallback } from 'react';
import AuthPage from './components/auth/AuthPage';
import MainApp from './components/main/MainApp';
import { getLoggedInUser, logoutUser } from './services/authService';
import type { User } from './types';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(getLoggedInUser());

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  return (
    <div className="min-h-screen font-sans text-slate-800">
      <Toaster position="top-center" reverseOrder={false} />
      {user ? (
        <MainApp user={user} onLogout={handleLogout} />
      ) : (
        <AuthPage onLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;
