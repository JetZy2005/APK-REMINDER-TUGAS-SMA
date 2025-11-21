import React from 'react';
import type { User } from '../../types';
import { LogOutIcon } from '../ui/Icons';

interface NavbarProps {
  user: User;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-white/70 backdrop-blur-lg shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="text-lg font-bold text-primary-600">
            <span className="hidden sm:inline">Selamat Datang, </span>{user.fullName.split(' ')[0]}!
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
              aria-label="Logout"
            >
              <LogOutIcon className="w-5 h-5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
