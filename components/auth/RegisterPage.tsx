
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { register } from '../../services/authService';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { EyeIcon, EyeSlashIcon } from '../ui/Icons';

interface RegisterPageProps {
  onRegisterSuccess: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onRegisterSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [nisn, setNisn] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nisn.length !== 6) {
      toast.error('NISN harus terdiri dari 6 digit angka.');
      return;
    }

    setIsLoading(true);
    const result = register({ fullName, nisn, password });

    setTimeout(() => {
      if (result.success) {
        toast.success('Registrasi berhasil! Silakan login.');
        onRegisterSuccess();
      } else {
        toast.error(result.message || 'Terjadi kesalahan.');
        setIsLoading(false);
      }
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Register</h2>
      <Input
        id="register-fullname"
        type="text"
        label="Nama Lengkap"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Masukkan Nama Anda"
        required
      />
      <Input
        id="register-nisn"
        type="text"
        label="NISN (6 digit)"
        value={nisn}
        onChange={(e) => setNisn(e.target.value.replace(/\D/g, ''))}
        maxLength={6}
        placeholder="123456"
        required
      />
      <Input
        id="register-password"
        type={showPassword ? "text" : "password"}
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
        minLength={6}
        required
        rightElement={
            <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-slate-600 focus:outline-none"
                aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                tabIndex={-1}
            >
                {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
            </button>
        }
      />
      <Button type="submit" fullWidth isLoading={isLoading}>
        Register
      </Button>
    </form>
  );
};

export default RegisterPage;
