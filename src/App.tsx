import React, { useState } from 'react';
import { Screen, UserProfile, WishlistItem, Address, Order, CartItem, Product } from './types';
import { INITIAL_WISHLIST, INITIAL_ADDRESSES, INITIAL_ORDERS, PRODUCTS } from './data';

// Import Screens
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CatalogScreen from './components/CatalogScreen';
import LoginScreen from './components/LoginScreen';
import FavoritesScreen from './components/FavoritesScreen';
import OrdersScreen from './components/OrdersScreen';
import SettingsScreen from './components/SettingsScreen';
import AddressesScreen from './components/AddressesScreen';
import CheckoutScreen from './components/CheckoutScreen';
import Error404Screen from './components/Error404Screen';

import { Check, X, ShieldAlert, ShoppingBag, Eye, Heart } from 'lucide-react';

export default function App() {
  // Authentication & Profile States
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile>({
    firstName: 'Aiden',
    lastName: 'Pierce',
    email: 'aiden.pierce@example.com',
    phone: '+1 (555) 019-2834',
  });

  // Navigation state
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.CATALOG);

  // E-commerce state
  const [wishlist, setWishlist] = useState<WishlistItem[]>(INITIAL_WISHLIST);
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Mini transient Notifications
  const [toast, setToast] = useState<{ show: boolean; text: string; mode: 'success' | 'info' }>({
    show: false,
    text: '',
    mode: 'success'
  });

  // Helper additions for CatalogScreen
  const handleAddProductToWishlist = (product: Product) => {
    const isFav = wishlist.some(item => item.id === product.id || item.id === `fav-manual-${product.id}` || item.name.toLowerCase() === product.name.toLowerCase());
    if (isFav) {
      setWishlist(prev => prev.filter(item => item.id !== product.id && item.id !== `fav-manual-${product.id}` && item.name.toLowerCase() !== product.name.toLowerCase()));
      triggerToast(`Удалено из избранного: ${product.name}`, 'info');
    } else {
      const newItem: WishlistItem = {
        id: `fav-manual-${product.id}`,
        name: product.name,
        price: product.price,
        image: product.image,
        spec: `${product.colors[0]} / Размер ${product.sizes[0]}`,
        alt: product.alt
      };
      setWishlist(prev => [...prev, newItem]);
      triggerToast(`Добавлено в избранное: ${product.name}`);
    }
  };

  const handleAddProductToCart = (product: Product, size: string, color: string) => {
    const specId = `spec-${product.id}-${size}-${color}`;
    setCartItems(prev => {
      const existing = prev.find(item => item.id === specId);
      if (existing) {
        return prev.map(item => item.id === specId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [
        ...prev,
        {
          id: specId,
          name: product.name.toUpperCase(),
          price: product.price,
          size: size,
          color: color,
          quantity: 1,
          imageAlt: product.alt
        }
      ];
    });
    triggerToast(`Товар добавлен в корзину: ${product.name} (${color}, разм. ${size})`);
  };

  // Action methods
  const triggerToast = (text: string, mode: 'success' | 'info' = 'success') => {
    setToast({ show: true, text, mode });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    setIsLoggedIn(true);
    setActiveScreen(Screen.FAVORITES);
    triggerToast('Успешный вход в аккаунт!');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser({ firstName: 'Гость', lastName: '', email: '', phone: '' });
    setActiveScreen(Screen.LOGIN);
    triggerToast('Вы вышли из вашего аккаунта', 'info');
  };

  // Wishlist Actions
  const handleRemoveWishlistItem = (id: string) => {
    const item = wishlist.find(i => i.id === id);
    setWishlist(wishlist.filter(item => item.id !== id));
    if (item) {
      triggerToast(`Удалено: ${item.name}`, 'info');
    }
  };

  const handleResetWishlist = () => {
    setWishlist(INITIAL_WISHLIST);
    triggerToast('Список избранного восстановлен');
  };

  // Cart Actions
  const handleAddToCart = (item: WishlistItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name.toUpperCase(),
          price: item.price,
          size: item.spec.split('/')[1]?.trim() || 'M',
          color: item.spec.split('/')[0]?.trim() || 'Угольный',
          quantity: 1,
          imageAlt: item.alt,
        },
      ];
    });
    triggerToast(`Товар добавлен в корзину: ${item.name}`);
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Addresses Actions
  const handleSetDefaultAddress = (id: string) => {
    setAddresses(
      addresses.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
    );
    triggerToast('Основной адрес доставки успешно изменен');
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter((address) => address.id !== id));
    triggerToast('Адрес удален', 'info');
  };

  const handleAddAddress = (newAddr: Address) => {
    if (newAddr.isDefault) {
      setAddresses(addresses.map((a) => ({ ...a, isDefault: false })).concat(newAddr));
    } else {
      setAddresses([...addresses, newAddr]);
    }
    triggerToast('Новый адрес создан');
  };

  const handleUpdateAddress = (updatedAddr: Address) => {
    setAddresses(
      addresses.map((addr) => {
        if (addr.id === updatedAddr.id) {
          return updatedAddr;
        }
        if (updatedAddr.isDefault) {
          return { ...addr, isDefault: false };
        }
        return addr;
      })
    );
    triggerToast('Адрес обновлен');
  };

  // Settings Save
  const handleSaveSettings = (updatedProfile: UserProfile) => {
    setUser(updatedProfile);
  };

  // Checkout Success Mock Order Injector
  const handleAddMockOrder = (totalPrice: number, names: string[]) => {
    const freshOrder: Order = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' }),
      total: totalPrice,
      status: 'В ПРОИЗВОДСТВЕ',
      items: names.map((name, i) => ({
        id: `fresh-item-${i}`,
        name: name,
        price: totalPrice / names.length, // distribute
        size: 'L',
        color: 'Угольный',
      })),
    };

    setOrders([freshOrder, ...orders]);
  };

  // Helper title finder for active screen
  const getScreenTitle = () => {
    switch (activeScreen) {
      case Screen.CATALOG:
        return 'КАТАЛОГ ИЗДЕЛИЙ';
      case Screen.LOGIN:
        return 'Вход';
      case Screen.FAVORITES:
        return 'ИЗБРАННОЕ';
      case Screen.ORDERS:
        return 'ИСТОРИЯ ЗАКАЗОВ';
      case Screen.SETTINGS:
        return 'НАСТРОЙКИ';
      case Screen.ADDRESSES:
        return 'МОИ АДРЕСА';
      case Screen.CHECKOUT:
        return 'ОФОРМЛЕНИЕ ЗАКАЗА';
      case Screen.ERROR_404:
        return 'СТРАНИЦА ОШИБКИ';
      default:
        return 'АККАУНТ';
    }
  };

  // Main screen routing logic
  const renderActiveScreen = () => {
    // If not logged in & trying to access secure screens, redirect or enforce login view (standard good practice)
    const isSecureScreen = [
      Screen.ORDERS,
      Screen.SETTINGS,
      Screen.ADDRESSES,
    ].includes(activeScreen);

    if (isSecureScreen && !isLoggedIn) {
      return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
    }

    switch (activeScreen) {
      case Screen.CATALOG:
        return (
          <CatalogScreen
            onAddProductToWishlist={handleAddProductToWishlist}
            onAddProductToCart={handleAddProductToCart}
            wishlist={wishlist}
            triggerToast={triggerToast}
          />
        );
      case Screen.LOGIN:
        return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
      case Screen.FAVORITES:
        return (
          <FavoritesScreen
            wishlist={wishlist}
            onRemoveItem={handleRemoveWishlistItem}
            onAddToCart={handleAddToCart}
            onResetWishlist={handleResetWishlist}
          />
        );
      case Screen.ORDERS:
        return <OrdersScreen orders={orders} setActiveScreen={setActiveScreen} />;
      case Screen.SETTINGS:
        return <SettingsScreen user={user} onSave={handleSaveSettings} />;
      case Screen.ADDRESSES:
        return (
          <AddressesScreen
            addresses={addresses}
            onSetDefault={handleSetDefaultAddress}
            onDeleteAddress={handleDeleteAddress}
            onAddAddress={handleAddAddress}
            onUpdateAddress={handleUpdateAddress}
          />
        );
      case Screen.CHECKOUT:
        return (
          <CheckoutScreen
            cartItems={cartItems}
            onClearCart={handleClearCart}
            setActiveScreen={setActiveScreen}
            onAddMockOrder={handleAddMockOrder}
          />
        );
      case Screen.ERROR_404:
        return <Error404Screen setActiveScreen={setActiveScreen} />;
      default:
        return <FavoritesScreen wishlist={wishlist} onRemoveItem={handleRemoveWishlistItem} onAddToCart={handleAddToCart} onResetWishlist={handleResetWishlist} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcf9f8] flex flex-col md:flex-row relative">
      
      {/* Absolute floating micro toasts */}
      {toast.show && (
        <div id="app-toast" className={`fixed top-6 right-6 p-4 border border-[#032117] flex items-center gap-3 shadow-md z-50 animate-slide-in ${
          toast.mode === 'success' ? 'bg-[#032117] text-white' : 'bg-[#fcf9f8] text-[#032117]'
        }`}>
          {toast.mode === 'success' ? (
            <div className="bg-white text-[#032117] p-0.5 font-bold text-xs">
              <Check size={14} />
            </div>
          ) : (
            <div className="bg-[#032117] text-white p-0.5 font-bold text-xs">
              !
            </div>
          )}
          <span className="font-mono text-xs uppercase tracking-wider font-semibold">
            {toast.text}
          </span>
          <button 
            onClick={() => setToast(prev => ({ ...prev, show: false }))} 
            className="hover:opacity-60 pl-2 text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Structural Layout Side Panel */}
      <Sidebar
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        user={user}
      />

      {/* Main content viewport block */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Dynamic header tracker */}
        <Header
          title={getScreenTitle()}
          cartCount={cartItems.reduce((acc, c) => acc + c.quantity, 0)}
          setActiveScreen={setActiveScreen}
          isLoggedIn={isLoggedIn}
          onSearchClick={() => triggerToast('Функция интеллектуального поиска в разработке', 'info')}
        />

        {/* Dynamic rendered subscreen with motion wrap */}
        <main className="flex-grow pb-16 overflow-x-hidden">
          {renderActiveScreen()}
        </main>

        {/* Minimalist industrial footer */}
        <footer className="border-t border-[#032117]/10 py-6 px-12 flex flex-col sm:flex-row justify-between items-center bg-[#fcf9f8] text-[9px] uppercase tracking-widest text-[#5c5f60] font-mono gap-4 mt-auto">
          <div>
            © 2026 KRLA NORTHERN ARTISAN. Все права защищены.
          </div>
          <div className="flex gap-6">
            <button className="hover:text-[#032117] transition-all" onClick={() => triggerToast('Конфиденциальность KRLA охраняется')}>Конфиденциальность</button>
            <button className="hover:text-[#032117] transition-all" onClick={() => triggerToast('Юридические правила KRLA')}>Правила пользования</button>
            <button className="hover:text-[#032117] transition-all" onClick={() => setActiveScreen(Screen.ERROR_404)}>Система</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
