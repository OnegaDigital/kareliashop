import React, { useState } from 'react';
import { Product, WishlistItem } from '../types';
import { PRODUCTS } from '../data';
import { Heart, ShoppingBag, Eye, SlidersHorizontal, ArrowUpDown, Sparkles, Check, Info } from 'lucide-react';

interface CatalogScreenProps {
  onAddProductToWishlist: (product: Product) => void;
  onAddProductToCart: (product: Product, size: string, color: string) => void;
  wishlist: WishlistItem[];
  triggerToast: (text: string, mode?: 'success' | 'info') => void;
}

export default function CatalogScreen({
  onAddProductToWishlist,
  onAddProductToCart,
  wishlist,
  triggerToast
}: CatalogScreenProps) {
  // Filter and query states
  const [activeCategory, setActiveCategory] = useState<string>('ВСЕ');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('DEFAULT'); // 'DEFAULT', 'PRICE_ASC', 'PRICE_DESC'

  // Selected Product for detailed brutalist Quick View Drawer
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Custom specifications inside local view
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  const categories = ['ВСЕ', 'ВЕРХНЯЯ ОДЕЖДА', 'ТРИКОТАЖ', 'БРЮКИ', 'ОБУВЬ', 'АКСЕССУАРЫ'];

  // Handle Quick View entry point
  const handleOpenQuickView = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0] || 'M');
    setSelectedColor(product.colors[0] || 'Черный');
  };

  // Check if item is already in wishlist
  const isItemInWishlist = (prodId: string) => {
    return wishlist.some(item => item.id === `fav-manual-${prodId}` || item.id === prodId || item.name.toLowerCase() === PRODUCTS.find(p => p.id === prodId)?.name.toLowerCase());
  };

  // Filter products
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'ВСЕ' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'PRICE_ASC') return a.price - b.price;
    if (sortBy === 'PRICE_DESC') return b.price - a.price;
    return 0; // DEFAULT (no sorting)
  });

  return (
    <div className="p-6 md:p-12 w-full flex flex-col gap-8">
      {/* Hero Brand Identity Banner */}
      <section className="border border-[#032117] p-8 bg-white flex flex-col md:flex-row justify-between items-start md:items-center relative brutalist-grid overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-2 border-b border-r border-[#032117]"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-b border-l border-[#032117]"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-t border-r border-[#032117]"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-t border-l border-[#032117]"></div>
        
        <div className="space-y-2 z-10">
          <span className="bg-[#032117] text-white font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 font-semibold">
            Коллекция KRLA ARCHIVE 01
          </span>
          <h1 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter text-[#032117]">
            ИНДУСТРИАЛЬНЫЙ МИНИМАЛИЗМ
          </h1>
          <p className="text-xs md:text-sm text-[#5c5f60] max-w-xl uppercase tracking-wider font-semibold">
            Чистые силуэты, северная функциональность и уважение к бруталистской архитектуре.
          </p>
        </div>

        <div className="mt-4 md:mt-0 bg-[#032117] text-white p-4 font-mono text-center border border-white z-10 flex flex-col items-center">
          <span className="text-[10px] tracking-widest leading-none font-bold">БЕСПЛАТНАЯ ДОСТАВКА</span>
          <span className="text-xs font-semibold mt-1">ОТ $300 ПО ВСЕМУ МИРУ</span>
        </div>
      </section>

      {/* Control Utility and Filters Bar */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center border-b border-[#032117] pb-6 gap-6">
        
        {/* Categories Scroller */}
        <div className="flex gap-2 overflow-x-auto w-full xl:w-auto pb-2 xl:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-[10px] md:text-xs font-mono uppercase tracking-widest font-bold border transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#032117] text-white border-[#032117]'
                  : 'bg-white border-[#032117]/30 text-[#5c5f60] hover:text-[#032117] hover:border-[#032117]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
          {/* Real-time search query box */}
          <input
            type="text"
            placeholder="Поиск по изделиям / материалу..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-grow sm:w-64 bg-white border border-[#032117] px-4 py-2 font-mono text-xs uppercase focus:ring-1 focus:ring-[#032117] rounded-none outline-none"
          />

          {/* Sort selection dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-48 appearance-none bg-white border border-[#032117] px-4 py-2.5 font-mono text-xs uppercase text-[#1c1b1b] pr-10 focus:ring-1 focus:ring-[#032117] rounded-none cursor-pointer"
              style={{
                backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg xmlns='http://www.w3.org/2000/svg' width='292.4' height='292.4'%3E%3Cpath fill='%23032117' d='M287 69.4a17.6 17.6 0 0 0-13-5.4H18.4c-5 0-9.3 1.8-12.9 5.4A17.6 17.6 0 0 0 0 82.2c0 5 1.8 9.3 5.4 12.9l128 127.9c3.6 3.6 7.8 5.4 12.8 5.4s9.2-1.8 12.8-5.4L287 95c3.5-3.5 5.4-7.8 5.4-12.8 0-5-1.9-9.2-5.5-12.8z'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right .7rem top 50%',
                backgroundSize: '.6rem auto'
              }}
            >
              <option value="DEFAULT">По умолчанию</option>
              <option value="PRICE_ASC">Цена: по возрастанию</option>
              <option value="PRICE_DESC">Цена: по убыванию</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {sortedProducts.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-[#032117]/30 flex flex-col items-center justify-center gap-4 max-w-md mx-auto w-full bg-white leading-relaxed">
          <Info className="text-[#5c5f60]" size={36} />
          <h3 className="font-display font-medium text-lg uppercase tracking-tight text-[#032117]">Соответствий не найдено</h3>
          <p className="text-xs text-[#5c5f60]">Попробуйте другой поисковый запрос или выберите другую категорию текстиля.</p>
          <button 
            onClick={() => { setActiveCategory('ВСЕ'); setSearchQuery(''); }} 
            className="text-xs font-mono uppercase bg-[#032117] text-white px-6 py-2.5 hover:bg-neutral-900"
          >
            СБРОСИТЬ ХАРАКТЕРИСТИКИ
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {sortedProducts.map((product) => {
            const favorited = isItemInWishlist(product.id);
            return (
              <article key={product.id} className="group flex flex-col p-2 bg-white border border-transparent hover:border-[#032117]/10 transition-all">
                {/* Image Display */}
                <div 
                  className="relative w-full aspect-[3/4] bg-[#f5f6f8] overflow-hidden border border-[#032117] mb-3 cursor-pointer"
                  onClick={() => handleOpenQuickView(product)}
                >
                  <img 
                    src={product.image} 
                    alt={product.alt} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center grayscale contrast-125 mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute bottom-2 left-2 bg-[#032117] text-[#fcf9f8] font-mono text-[8px] uppercase tracking-widest px-2 py-1 font-semibold select-none leading-none z-10">
                    {product.category}
                  </span>

                  {/* Add to Wishlist Quick Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddProductToWishlist(product);
                    }}
                    title={favorited ? 'В избранном' : 'В избранное'}
                    className={`absolute top-2 right-2 p-2.5 border border-[#032117] transition-all z-10 ${
                      favorited ? 'bg-[#032117] text-white' : 'bg-white text-[#032117] hover:bg-[#032117] hover:text-white'
                    }`}
                  >
                    <Heart size={14} fill={favorited ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Info Text */}
                <div className="flex flex-col gap-1 cursor-pointer" onClick={() => handleOpenQuickView(product)}>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-display text-sm font-black uppercase text-[#1c1b1b] tracking-tight group-hover:text-[#032117] transition-all line-clamp-1">
                      {product.name}
                    </h3>
                    <span className="font-mono text-sm font-bold text-[#1c1b1b] shrink-0">
                      ${product.price}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[#5c5f60] uppercase font-mono tracking-wider">
                    <span>{product.material}</span>
                    <span className="text-[#032117] font-semibold">{product.sizes.length} разм.</span>
                  </div>
                </div>

                {/* Quick actions panel */}
                <div className="mt-4 flex gap-2">
                  <button 
                    onClick={() => handleOpenQuickView(product)}
                    className="flex-1 bg-white border border-[#032117] font-mono font-bold text-[11px] uppercase tracking-widest text-[#1c1b1b] py-3 hover:bg-[#032117] hover:text-white transition-all flex items-center justify-center gap-1.5"
                  >
                    <SlidersHorizontal size={12} />
                    ВЫБРАТЬ
                  </button>
                  <button 
                    onClick={() => {
                      onAddProductToCart(product, product.sizes[0], product.colors[0]);
                    }}
                    className="p-3 bg-[#032117] hover:bg-neutral-900 text-white border border-[#032117] transition-colors"
                    title="Быстро добавить первую комплектацию"
                  >
                    <ShoppingBag size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Product Specification Sheet Modal Drawer (Brutalist Quick View) */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl bg-[#fcf9f8] border-2 border-[#032117] relative animate-slide-in p-6 md:p-8 flex flex-col md:grid md:grid-cols-2 gap-8 shadow-[6px_6px_0px_0px_rgba(3,33,23,1)]">
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 text-[#032117] border border-transparent hover:border-[#032117] bg-slate-100 transition-colors z-20"
              aria-label="Close details"
            >
              ✕
            </button>

            {/* Left Col: Image display */}
            <div className="relative w-full aspect-[3/4] bg-[#eae7e7] border border-[#032117] overflow-hidden">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.alt} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center grayscale contrast-125"
              />
              <span className="absolute bottom-2 left-2 bg-[#032117] text-white font-mono text-[9px] uppercase tracking-widest px-2 py-1">
                KRLA {selectedProduct.category}
              </span>
            </div>

            {/* Right Col: Interactive controls */}
            <div className="flex flex-col justify-between gap-6">
              
              <div className="space-y-4">
                {/* Title and details */}
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#5c5f60] font-bold">
                    Материал: {selectedProduct.material}
                  </span>
                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#032117] mt-1 pr-6">
                    {selectedProduct.name}
                  </h3>
                  <div className="font-mono text-xl font-bold text-[#032117] mt-1">
                    ${selectedProduct.price}
                  </div>
                </div>

                <p className="text-xs text-[#1c1b1b] leading-relaxed border-t border-b border-[#032117]/10 py-3">
                  {selectedProduct.description}
                </p>

                {/* Sizing choosing framework */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]">
                    Выберите Размер: <span className="text-[#5c5f60]">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`w-10 h-10 flex items-center justify-center font-mono text-xs border uppercase transition-all ${
                          selectedSize === size
                            ? 'bg-[#032117] text-white border-[#032117] font-bold'
                            : 'border-[#032117]/30 bg-white text-[#1c1b1b] hover:border-[#032117]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color choosing framework */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]">
                    Выберите Цветовую Схему: <span className="text-[#5c5f60]">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1.5 font-mono text-[10px] uppercase border transition-all ${
                          selectedColor === color
                            ? 'bg-[#032117] text-white border-[#032117] font-bold'
                            : 'border-[#c1c8c3] bg-white text-[#5c5f60] hover:border-[#032117]'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action operations */}
              <div className="space-y-2 border-t border-[#032117] pt-4 mt-auto">
                <button
                  type="button"
                  onClick={() => {
                    onAddProductToCart(selectedProduct, selectedSize, selectedColor);
                    setSelectedProduct(null);
                  }}
                  className="w-full bg-[#032117] hover:bg-neutral-900 text-white py-4 font-mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={14} />
                  ДОБАВИТЬ В КОРЗИНУ
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onAddProductToWishlist(selectedProduct);
                    }}
                    className="border border-[#032117] hover:bg-[#eae7e7] text-[#032117] py-3.5 font-mono text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-1.5"
                  >
                    <Heart size={12} fill={isItemInWishlist(selectedProduct.id) ? 'currentColor' : 'none'} />
                    ИЗБРАННОЕ
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="border border-[#c1c8c3] hover:bg-[#eae7e7] text-[#5c5f60] py-3.5 font-mono text-[10px] uppercase tracking-widest"
                  >
                    ЗАКРЫТЬ
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
