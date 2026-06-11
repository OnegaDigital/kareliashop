import React from 'react';
import { WishlistItem } from '../types';
import { X, ShoppingCart, RefreshCw, Heart } from 'lucide-react';

interface FavoritesScreenProps {
  wishlist: WishlistItem[];
  onRemoveItem: (id: string) => void;
  onAddToCart: (item: WishlistItem) => void;
  onResetWishlist: () => void;
}

export default function FavoritesScreen({
  wishlist,
  onRemoveItem,
  onAddToCart,
  onResetWishlist
}: FavoritesScreenProps) {
  return (
    <div className="p-6 md:p-12 w-full">
      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-6 max-w-md mx-auto">
          <div className="w-16 h-16 border border-dashed border-[#032117] flex items-center justify-center">
            <Heart size={28} className="text-[#5c5f60]" />
          </div>
          <div>
            <h2 className="text-xl font-display font-medium uppercase tracking-tight mb-2">
              СПИСОК ИЗБРАННОГО ПУСТ
            </h2>
            <p className="text-sm text-[#5c5f60]">
              Вы не сохранили ни одного товара. Исследуйте каталог KRLA, чтобы добавить товары в избранное.
            </p>
          </div>
          <button 
            onClick={onResetWishlist}
            className="border border-[#032117] bg-[#032117] text-white hover:bg-transparent hover:text-[#032117] px-8 py-3 text-xs uppercase tracking-widest font-mono transition-all flex items-center gap-2"
          >
            <RefreshCw size={14} className="animate-spin-slow" />
            СБРОСИТЬ И ПОКАЗАТЬ ТОВАРЫ
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div key={item.id} className="group flex flex-col border border-transparent hover:border-[#032117]/10 p-2 transition-all">
              {/* Product Image Stage */}
              <div className="relative w-full aspect-[3/4] bg-[#f5f6f8] overflow-hidden border border-[#032117] mb-3">
                <img 
                  src={item.image} 
                  alt={item.alt} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center grayscale contrast-125 mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                />
                <button 
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Удалить ${item.name} из избранного`}
                  className="absolute top-2 right-2 bg-white p-2 border border-[#032117] hover:bg-[#032117] hover:text-white transition-colors z-10"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Descriptions */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-display text-sm font-semibold uppercase text-[#1c1b1b] tracking-tight leading-tight">
                    {item.name}
                  </h3>
                  <span className="font-mono text-sm font-bold text-[#1c1b1b]">
                    ${item.price}
                  </span>
                </div>
                <p className="text-[10px] text-[#5c5f60] uppercase tracking-wider">
                  {item.spec}
                </p>
              </div>

              {/* Move to bag button */}
              <button 
                onClick={() => onAddToCart(item)}
                className="mt-4 w-full bg-white border border-[#032117] font-mono text-xs font-bold uppercase text-[#1c1b1b] py-3 hover:bg-[#032117] hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart size={13} />
                В КОРЗИНУ
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
