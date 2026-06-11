import React from 'react';
import { Screen } from '../types';
import { Search, ShoppingBag, User } from 'lucide-react';

interface HeaderProps {
  title: string;
  cartCount: number;
  setActiveScreen: (screen: Screen) => void;
  isLoggedIn: boolean;
  onSearchClick?: () => void;
}

export default function Header({
  title,
  cartCount,
  setActiveScreen,
  isLoggedIn,
  onSearchClick
}: HeaderProps) {
  return (
    <div className="hidden md:flex justify-between items-center px-12 py-6 w-full border-b border-[#032117] bg-[#fcf9f8]">
      <div className="text-3xl font-display font-medium uppercase tracking-tight text-[#032117]">
        {title}
      </div>
      <div className="flex gap-6 items-center text-[#032117]">
        <button 
          onClick={onSearchClick}
          className="cursor-pointer hover:opacity-70 transition-opacity p-2"
          aria-label="Search"
        >
          <Search size={20} />
        </button>
        <button 
          onClick={() => setActiveScreen(Screen.CHECKOUT)}
          className="cursor-pointer hover:opacity-70 transition-opacity relative p-2"
          aria-label="Shopping Cart"
        >
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
        <button 
          onClick={() => setActiveScreen(isLoggedIn ? Screen.SETTINGS : Screen.LOGIN)}
          className="cursor-pointer hover:opacity-70 transition-opacity p-2"
          aria-label="Account Profile"
        >
          <User size={20} />
        </button>
      </div>
    </div>
  );
}
