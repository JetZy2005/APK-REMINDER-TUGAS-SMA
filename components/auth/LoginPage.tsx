
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { login, loginWithGoogle } from '../../services/authService';
import type { User } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Modal from '../ui/Modal';
import { GoogleIcon, EyeIcon, EyeSlashIcon } from '../ui/Icons';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [fullName, setFullName] = useState('');
  const [nisn, setNisn] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Forgot Password State
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [forgotNisn, setForgotNisn] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !nisn || !password) {
      toast.error('Semua field wajib diisi!');
      return;
    }

    setIsLoading(true);
    const user = login(fullName, nisn, password);

    setTimeout(() => {
      if (user) {
        toast.success(`Selamat datang kembali, ${user.fullName}!`);
        onLogin(user);
      } else {
        toast.error('Nama, NISN, atau Password salah.');
        setIsLoading(false);
      }
    }, 500);
  };

  const handleGoogleLogin = () => {
      // Simulate Google Login
      setIsLoading(true);
      setTimeout(() => {
          const user = loginWithGoogle();
          toast.success(`Login Google Berhasil! Halo ${user.fullName}`);
          onLogin(user);
      }, 800);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
      e.preventDefault();
      if(!forgotNisn) {
          toast.error("Masukkan NISN atau Email Anda");
          return;
      }
      setIsForgotModalOpen(false);
      setForgotNisn('');
      toast.success("Link reset password telah dikirim! (Simulasi)");
  };

  return (
    <>
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Login</h2>
      <Input
        id="login-fullname"
        type="text"
        label="Nama Lengkap"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Masukkan Nama Anda"
        required
      />
      <Input
        id="login-nisn"
        type="text"
        label="NISN"
        value={nisn}
        onChange={(e) => setNisn(e.target.value)}
        placeholder="123456"
        required
      />
      <div>
          <Input
            id="login-password"
            type={showPassword ? "text" : "password"}
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            rightElement={
                <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-600 focus:outline-none"
                    aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                    tabIndex={-1} // Skip tab so user goes input -> login button directly
                >
                    {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                </button>
            }
          />
          <div className="flex justify-end mt-1">
            <button 
                type="button"
                onClick={() => setIsForgotModalOpen(true)}
                className="text-xs text-primary-600 hover:underline hover:text-primary-800"
            >
                Lupa Kata Sandi?
            </button>
          </div>
      </div>
      
      <Button type="submit" fullWidth isLoading={isLoading}>
        Login
      </Button>
      
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-slate-500">Atau masuk dengan</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all"
      >
        <GoogleIcon className="w-5 h-5 mr-3" />
        Google
      </button>
    </form>

    {/* Forgot Password Modal */}
    <Modal 
        isOpen={isForgotModalOpen} 
        onClose={() => setIsForgotModalOpen(false)}
        title="Reset Kata Sandi"
    >
        <form onSubmit={handleForgotPassword} className="space-y-4">
            <p className="text-sm text-slate-600">
                Masukkan NISN atau Email yang terdaftar. Kami akan mengirimkan tautan untuk mereset kata sandi Anda.
            </p>
            <Input
                id="forgot-nisn"
                type="text"
                label="NISN / Email"
                value={forgotNisn}
                onChange={(e) => setForgotNisn(e.target.value)}
                placeholder="123456 atau email@contoh.com"
                required
            />
             <div className="flex justify-end space-x-3 pt-2">
                <Button type="button" variant="secondary" onClick={() => setIsForgotModalOpen(false)}>Batal</Button>
                <Button type="submit" variant="primary">Kirim Link Reset</Button>
            </div>
        </form>
    </Modal>
    </>
  );
};

export default LoginPage;
