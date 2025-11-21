import React, { useState } from 'react';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import type { User } from '../../types';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600">Reminder Tugas SMA</h1>
          <p className="text-slate-500 mt-2">Kelola semua tugas sekolahmu di satu tempat.</p>
        </div>
        
        <div className="bg-white shadow-2xl rounded-2xl p-8">
          {isLoginView ? (
            <LoginPage onLogin={onLogin} />
          ) : (
            <RegisterPage onRegisterSuccess={() => setIsLoginView(true)} />
          )}

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLoginView(!isLoginView)}
              className="text-sm font-medium text-primary-600 hover:text-primary-500 transition-colors"
            >
              {isLoginView ? 'Belum punya akun? Daftar di sini' : 'Sudah punya akun? Login di sini'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
