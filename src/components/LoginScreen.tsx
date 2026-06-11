import React, { useState } from 'react';
import { UserProfile, Screen } from '../types';
import { ShoppingBag, User, ArrowRight, ShieldCheck, Mail, Lock } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (user: UserProfile) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('aiden.pierce@example.com');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Пожалуйста, заполните все поля.');
      return;
    }
    
    setIsLoading(true);
    setErrorMessage('');

    // Simulate luxury brand loading state
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        firstName: 'Aiden',
        lastName: 'Pierce',
        email: email,
        phone: '+1 (555) 019-2834',
      });
    }, 850);
  };

  return (
    <div className="flex-grow flex flex-col justify-center items-center py-24 px-6 md:px-12 brutalist-grid">
      <div className="w-full max-w-[480px] bg-white border border-[#032117] p-8 md:p-12 flex flex-col gap-6 shadow-none relative">
        
        {/* Subtle decorative corners */}
        <div className="absolute top-0 left-0 w-2 h-2 border-b border-r border-[#032117]"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-b border-l border-[#032117]"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-t border-r border-[#032117]"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-t border-l border-[#032117]"></div>

        <div className="text-center">
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-[#032117] mb-2">
            ВХОД
          </h1>
          <p className="text-sm text-[#5c5f60] max-w-sm mx-auto">
            Получите доступ к вашему аккаунту индустриального наследия KRLA.
          </p>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 text-red-700 text-xs tracking-wider uppercase border border-red-300 text-center">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="email">
              <Mail size={12} /> EMAIL
            </label>
            <input 
              id="email"
              type="email"
              placeholder="Введите ваш email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#032117] bg-transparent p-3 text-sm font-medium focus:ring-1 focus:ring-[#032117]"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-end w-full">
              <label className="text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="password">
                <Lock size={12} /> ПАРОЛЬ
              </label>
              <button 
                type="button"
                className="text-[10px] uppercase text-[#5c5f60] tracking-wider hover:text-[#032117] underline transition-all"
                onClick={() => alert('Ссылка для восстановления пароля отправлена на ваш email')}
              >
                ЗАБЫЛИ ПАРОЛЬ?
              </button>
            </div>
            <input 
              id="password"
              type="password"
              placeholder="Введите ваш пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#032117] bg-transparent p-3 text-sm focus:ring-1 focus:ring-[#032117]"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#032117] text-white py-4 font-mono font-medium text-sm tracking-widest uppercase hover:bg-opacity-95 transition-all text-center flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent animate-spin inline-block"></span>
                ВХОД...
              </span>
            ) : (
              <>
                ВОЙТИ <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <div className="text-center font-mono text-[10px] text-[#5c5f60]/80">
          <span className="bg-[#eae7e7] text-[#032117] px-1 py-0.5 mr-1 font-bold">PRO TIP:</span>
          Можно использовать любой email и пароль для входа.
        </div>

        <div className="mt-4 pt-6 border-t border-[#eae7e7] text-center">
          <button 
            onClick={() => {
              // Direct login
              onLoginSuccess({
                firstName: 'Aiden',
                lastName: 'Pierce',
                email: 'aiden.pierce@example.com',
                phone: '+1 (555) 019-2834',
              });
            }}
            className="text-[11px] font-mono tracking-widest uppercase text-[#032117] hover:underline font-bold"
          >
            НЕТ АККАУНТА? СОЗДАТЬ АККАУНТ
          </button>
        </div>
      </div>
    </div>
  );
}
