import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Check, ArrowRight, X } from 'lucide-react';

interface SettingsScreenProps {
  user: UserProfile;
  onSave: (updated: UserProfile) => void;
}

export default function SettingsScreen({ user, onSave }: SettingsScreenProps) {
  // Local form states
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [language, setLanguage] = useState('ru');
  const [marketingMail, setMarketingMail] = useState(false);
  const [orderMail, setOrderMail] = useState(true);

  // Success Feedback Toast
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword || confirmPassword) {
      if (newPassword !== confirmPassword) {
        alert('Пароли не совпадают!');
        return;
      }
    }

    onSave({
      firstName,
      lastName,
      email,
      phone,
    });

    setToastMsg('Изменения успешно сохранены.');
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <div className="p-6 md:p-12 w-full max-w-3xl">
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-[#032117] text-white p-4 border border-white flex items-center gap-3 shadow-xl z-50 animate-slide-in">
          <div className="bg-white text-[#032117] rounded-full p-1">
            <Check size={16} />
          </div>
          <div>
            <p className="text-xs font-mono uppercase font-bold tracking-wider">{toastMsg}</p>
          </div>
          <button onClick={() => setShowToast(false)} className="text-white hover:opacity-60 pl-2">
            <X size={14} />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 1. Personal Information */}
        <div className="space-y-4">
          <h3 className="font-display font-semibold text-lg text-[#032117] border-b border-[#032117] pb-2 uppercase tracking-wide">
            Личная информация
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#5c5f60]" htmlFor="firstName">
                Имя
              </label>
              <input 
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-white border border-[#032117] text-sm p-3 focus:ring-1 focus:ring-[#032117]"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#5c5f60]" htmlFor="lastName">
                Фамилия
              </label>
              <input 
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-white border border-[#032117] text-sm p-3 focus:ring-1 focus:ring-[#032117]"
                required
              />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#5c5f60]" htmlFor="email">
                Email
              </label>
              <input 
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#032117] text-sm p-3 focus:ring-1 focus:ring-[#032117]"
                required
              />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#5c5f60]" htmlFor="phone">
                Телефон
              </label>
              <input 
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white border border-[#032117] text-sm p-3 focus:ring-1 focus:ring-[#032117]"
              />
            </div>
          </div>
        </div>

        {/* 2. Security */}
        <div className="space-y-4">
          <h3 className="font-display font-semibold text-lg text-[#032117] border-b border-[#032117] pb-2 uppercase tracking-wide">
            Безопасность
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#5c5f60]" htmlFor="currentPassword">
                Текущий пароль
              </label>
              <input 
                id="currentPassword"
                type="password"
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-white border border-[#032117] text-sm p-3 focus:ring-1 focus:ring-[#032117]"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#5c5f60]" htmlFor="newPassword">
                  Новый пароль
                </label>
                <input 
                  id="newPassword"
                  type="password"
                  placeholder="Введите новый пароль"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-white border border-[#032117] text-sm p-3 focus:ring-1 focus:ring-[#032117]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#5c5f60]" htmlFor="confirmPassword">
                  Подтвердите новый пароль
                </label>
                <input 
                  id="confirmPassword"
                  type="password"
                  placeholder="Повторите новый пароль"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white border border-[#032117] text-sm p-3 focus:ring-1 focus:ring-[#032117]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Preferences */}
        <div className="space-y-4">
          <h3 className="font-display font-semibold text-lg text-[#032117] border-b border-[#032117] pb-2 uppercase tracking-wide">
            Предпочтения
          </h3>
          <div className="grid grid-cols-1 gap-6">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#5c5f60]" htmlFor="language">
                Язык интерфеса
              </label>
              <div className="relative">
                <select 
                  id="language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full appearance-none bg-white border border-[#032117] text-sm p-3 pr-10 focus:ring-1 focus:ring-[#032117]"
                >
                  <option value="ru">Русский</option>
                  <option value="en">English (US)</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                  <option value="ja">日本語</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#032117]">
                  <span className="text-xs">▼</span>
                </div>
              </div>
            </div>

            {/* Notification triggers */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wide font-bold text-[#032117]">Маркетинговые письма</p>
                  <p className="text-xs text-[#5c5f60] mt-0.5">Получайте обновления о новых коллекциях и редакционных материалах.</p>
                </div>
                {/* Minimalist Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setMarketingMail(!marketingMail)}
                  className={`w-12 h-6 border border-[#032117] p-0.5 transition-colors duration-200 focus:outline-none flex ${
                    marketingMail ? 'bg-[#032117]' : 'bg-[#eae7e7]'
                  }`}
                >
                  <div className={`w-5 h-4.5 bg-white border border-[#032117] transform transition-transform duration-200 ${
                    marketingMail ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-[#c1c8c3] pt-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wide font-bold text-[#032117]">Уведомления о заказах</p>
                  <p className="text-xs text-[#5c5f60] mt-0.5">Важные обновления относительно ваших покупок и статуса доставки.</p>
                </div>
                {/* Minimalist Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setOrderMail(!orderMail)}
                  className={`w-12 h-6 border border-[#032117] p-0.5 transition-colors duration-200 focus:outline-none flex ${
                    orderMail ? 'bg-[#032117]' : 'bg-[#eae7e7]'
                  }`}
                >
                  <div className={`w-5 h-4.5 bg-white border border-[#032117] transform transition-transform duration-200 ${
                    orderMail ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="pt-6 border-t border-[#032117] flex justify-end gap-4">
          <button 
            type="button"
            onClick={() => {
              setFirstName(user.firstName);
              setLastName(user.lastName);
              setEmail(user.email);
              setPhone(user.phone);
              alert('Изменения сброшены');
            }}
            className="bg-white border border-[#032117] text-[#032117] font-mono text-xs uppercase tracking-widest px-6 py-4 hover:bg-[#eae7e7] transition-colors"
          >
            ОТМЕНА
          </button>
          <button 
            type="submit"
            className="bg-[#032117] hover:bg-neutral-900 text-white font-mono text-xs uppercase tracking-widest px-8 py-4 transition-colors flex items-center gap-2"
          >
            СОХРАНИТЬ ИЗМЕНЕНИЯ
            <ArrowRight size={14} />
          </button>
        </div>
      </form>
    </div>
  );
}
