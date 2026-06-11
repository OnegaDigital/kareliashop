import React from 'react';
import { Screen, UserProfile } from '../types';
import { 
  ReceiptText, 
  MapPin, 
  Heart, 
  Settings, 
  LogOut,
  User,
  Menu,
  X,
  Compass
} from 'lucide-react';

interface SidebarProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  user: UserProfile;
}

export default function Sidebar({ 
  activeScreen, 
  setActiveScreen, 
  isLoggedIn, 
  onLogout,
  user 
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const publicMenuItems = [
    {
      screen: Screen.CATALOG,
      label: 'Каталог',
      icon: Compass,
    }
  ];

  const menuItems = [
    {
      screen: Screen.FAVORITES,
      label: 'Избранное',
      icon: Heart,
    },
    {
      screen: Screen.ORDERS,
      label: 'История заказов',
      icon: ReceiptText,
    },
    {
      screen: Screen.ADDRESSES,
      label: 'Адреса',
      icon: MapPin,
    },
    {
      screen: Screen.SETTINGS,
      label: 'Настройки',
      icon: Settings,
    },
  ];

  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 bg-[#fcf9f8] border-b border-[#032117] sticky top-0 z-50">
        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-[#032117] hover:opacity-80 focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <span 
          onClick={() => setActiveScreen(Screen.FAVORITES)} 
          className="font-display text-2xl font-bold tracking-tighter text-[#032117] cursor-pointer"
        >
          KRLA
        </span>
        <div className="flex gap-4 items-center">
          <button 
            onClick={() => setActiveScreen(Screen.CHECKOUT)}
            className="text-[#032117] relative hover:opacity-80"
          >
            <div className="w-5 h-5 flex items-center justify-center text-xs font-bold text-white bg-[#032117]">
              !
            </div>
          </button>
          <button 
            onClick={() => setActiveScreen(isLoggedIn ? Screen.SETTINGS : Screen.LOGIN)}
            className="text-[#032117] hover:opacity-80"
          >
            <User size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer Menu */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-[#fcf9f8] border-r border-[#032117] z-50 transform transition-transform duration-300 md:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-[#032117] flex justify-between items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-[#032117] uppercase tracking-tight">KRLA АККАУНТ</h2>
            <p className="text-xs uppercase tracking-widest text-[#5c5f60] mt-1">
              {isLoggedIn ? 'Подтвержденный участник' : 'Гость'}
            </p>
          </div>
          <button onClick={() => setMobileOpen(false)} className="text-[#032117]">
            <X size={20} />
          </button>
        </div>

        <nav className="p-4 flex flex-col gap-1">
          {publicMenuItems.map((item) => {
            const Icon = item.icon;
            const active = activeScreen === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => {
                  setActiveScreen(item.screen);
                  setMobileOpen(false);
                }}
                className={`flex items-center gap-3 w-full text-left px-4 py-3 text-sm font-medium uppercase tracking-widest transition-all ${
                  active 
                    ? 'bg-[#032117] text-white font-bold' 
                    : 'text-[#5c5f60] hover:text-[#032117] hover:bg-[#dee0e2]'
                }`}
              >
                <Icon size={18} fill={active && item.screen === Screen.FAVORITES ? "currentColor" : "none"} />
                {item.label}
              </button>
            );
          })}

          {isLoggedIn && menuItems.map((item) => {
            const Icon = item.icon;
            const active = activeScreen === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => {
                  setActiveScreen(item.screen);
                  setMobileOpen(false);
                }}
                className={`flex items-center gap-3 w-full text-left px-4 py-3 text-sm font-medium uppercase tracking-widest transition-all ${
                  active 
                    ? 'bg-[#032117] text-white font-bold' 
                    : 'text-[#5c5f60] hover:text-[#032117] hover:bg-[#dee0e2]'
                }`}
              >
                <Icon size={18} fill={active && item.screen === Screen.FAVORITES ? "currentColor" : "none"} />
                {item.label}
              </button>
            );
          })}

          <button
            onClick={() => {
              setActiveScreen(Screen.ERROR_404);
              setMobileOpen(false);
            }}
            className={`flex items-center gap-3 w-full text-left px-4 py-3 text-sm font-medium uppercase tracking-widest mt-4 border border-dashed border-[#032117] hover:bg-[#eae7e7] text-[#032117]`}
          >
            <span className="font-bold font-mono">404</span>
            Тест страницы 404
          </button>

          {isLoggedIn ? (
            <button
              onClick={() => {
                onLogout();
                setMobileOpen(false);
              }}
              className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm font-medium uppercase tracking-widest text-red-700 hover:bg-red-50 mt-auto pt-8"
            >
              <LogOut size={18} />
              Выйти
            </button>
          ) : (
            <button
              onClick={() => {
                setActiveScreen(Screen.LOGIN);
                setMobileOpen(false);
              }}
              className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm font-medium uppercase tracking-widest text-[#032117] hover:bg-[#dee0e2] mt-6"
            >
              <User size={18} />
              Вход в аккаунт
            </button>
          )}
        </nav>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col h-screen w-64 border-r border-[#032117] bg-[#fcf9f8] text-[#032117] py-8 flex-shrink-0 sticky top-0 justify-between">
        <div>
          <div className="px-6 mb-8">
            <h2 className="font-display text-lg font-black tracking-tight text-[#032117]">
              АККАУНТ KRLA
            </h2>
            <p className="text-[10px] uppercase tracking-widest text-[#5c5f60] mt-1 font-semibold">
              {isLoggedIn ? 'Подтвержденный Участник' : 'Гость'}
            </p>
          </div>

          <nav className="flex flex-col font-mono text-xs tracking-widest uppercase">
            {publicMenuItems.map((item) => {
              const Icon = item.icon;
              const active = activeScreen === item.screen;
              return (
                <button
                  key={item.screen}
                  onClick={() => setActiveScreen(item.screen)}
                  className={`flex items-center gap-3 px-6 py-3 text-left transition-all duration-75 uppercase tracking-wider text-xs ${
                    active
                      ? 'bg-[#032117] text-white font-bold border-l-4 border-[#032117]'
                      : 'text-[#5c5f60] hover:text-[#032117] hover:bg-[#f0eded]'
                  }`}
                >
                  <Icon size={16} fill={active && item.screen === Screen.FAVORITES ? "currentColor" : "none"} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {isLoggedIn ? (
              <>
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeScreen === item.screen;
                  return (
                    <button
                      key={item.screen}
                      onClick={() => setActiveScreen(item.screen)}
                      className={`flex items-center gap-3 px-6 py-3 text-left transition-all duration-75 uppercase tracking-wider text-xs ${
                        active
                          ? 'bg-[#032117] text-white font-bold border-l-4 border-[#032117]'
                          : 'text-[#5c5f60] hover:text-[#032117] hover:bg-[#f0eded]'
                      }`}
                    >
                      <Icon size={16} fill={active && item.screen === Screen.FAVORITES ? "currentColor" : "none"} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </>
            ) : (
              <button
                onClick={() => setActiveScreen(Screen.LOGIN)}
                className={`flex items-center gap-3 px-6 py-3 text-left transition-all duration-75 text-[#5c5f60] hover:text-[#032117] hover:bg-[#f0eded]`}
              >
                <User size={16} />
                <span>Войти / Создать</span>
              </button>
            )}

            <button
              onClick={() => setActiveScreen(Screen.ERROR_404)}
              className={`flex items-center gap-3 mx-4 my-3 px-4 py-2 border border-dashed border-[#032117] text-left transition-all duration-75 text-xs text-[#032117] hover:bg-[#eae7e7]`}
            >
              <span className="font-bold text-[10px] bg-[#032117] text-white px-1">404</span>
              <span>404 СТРАНИЦА ERROR</span>
            </button>
          </nav>
        </div>

        <div className="px-6 pb-4">
          {isLoggedIn ? (
            <button
              onClick={onLogout}
              className="w-full text-left font-mono text-[11px] tracking-wider uppercase text-[#5c5f60] hover:text-[#032117] transition-all flex items-center gap-2 py-2"
            >
              <LogOut size={14} />
              Выйти
            </button>
          ) : (
            <button
              onClick={() => setActiveScreen(Screen.LOGIN)}
              className="w-full text-left font-mono text-[11px] tracking-wider uppercase text-[#032117] font-bold hover:underline transition-all flex items-center gap-2 py-2"
            >
              <User size={14} />
              Вход
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
