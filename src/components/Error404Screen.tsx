import React, { useState, useEffect } from 'react';
import { Screen } from '../types';
import { ArrowLeft, Sparkles, RefreshCw, Layers } from 'lucide-react';

interface Error404ScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

export default function Error404Screen({ setActiveScreen }: Error404ScreenProps) {
  const [time, setTime] = useState('');

  // Update dynamic real-time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toUTCString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-grow flex flex-col justify-center items-center py-16 px-6 md:px-12 brutalist-grid text-[#032117] h-full min-h-[80vh]">
      <div className="w-full max-w-xl bg-white border-2 border-[#032117] p-8 md:p-12 relative flex flex-col gap-8 shadow-[6px_6px_0px_0px_rgba(3,33,23,1)]">
        
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 bg-[#032117] text-[#fcf9f8] font-mono text-[9px] uppercase tracking-widest px-3 py-1 text-center font-bold">
          System code: 404
        </div>

        {/* Oversized Stacked 404 headings */}
        <div className="flex flex-col select-none leading-none border-b border-[#032117] pb-6">
          <span className="font-display text-8xl md:text-9xl font-black tracking-tighter hover:scale-103 transition-transform text-[#032117]">
            404
          </span>
          <span className="font-display text-4xl font-extrabold uppercase tracking-widest text-[#032117] mt-2 border-t border-dashed border-[#032117]/30 pt-2">
            СТРАНИЦА НЕ НАЙДЕНА
          </span>
        </div>

        {/* Informative message */}
        <p className="text-sm tracking-wide text-[#1c1b1b] leading-relaxed">
          УПС! Запрошенная вами страница не существует. Возможно, она была удалена, переименована или временно недоступна в архиве KRLA Northern Artisan.
        </p>

        {/* Dynamically active telemetry box */}
        <div className="border border-[#032117] bg-[#fcf9f8] p-4 font-mono text-xs text-[#5c5f60] space-y-2 flex flex-col justify-between">
          <div className="flex justify-between items-center text-[10px] uppercase font-bold text-[#032117]">
            <span className="flex items-center gap-1"><Layers size={12} /> ТЕЛЕМЕТРИЯ СЕРВЕРА</span>
            <span className="animate-pulse bg-green-700 w-2 h-2 rounded-full"></span>
          </div>
          <div className="flex flex-col gap-1 text-[11px] font-mono">
            <div className="flex justify-between">
              <span>ЛОКАЛЬНОЕ ВРЕМЯ (UTC):</span>
              <span className="text-[#032117] font-bold">{time || 'Загрузка...'}</span>
            </div>
            <div className="flex justify-between">
              <span>ХОСТ ПРЕДОСТАВЛЕНИЯ:</span>
              <span className="text-[#032117]">KRLA_CLOUD_ENGINE</span>
            </div>
            <div className="flex justify-between">
              <span>СИСТЕМА:</span>
              <span className="text-red-700 font-bold">RESOURCE_NOT_FOUND (ERR_404)</span>
            </div>
          </div>
        </div>

        {/* Action controls */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#032117]">
          <button 
            onClick={() => setActiveScreen(Screen.FAVORITES)}
            className="flex-1 bg-[#032117] hover:bg-neutral-900 text-white font-mono text-xs uppercase tracking-widest font-bold py-4 transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft size={14} />
            НА ГЛАВНУЮ
          </button>
          
          <button 
            onClick={() => {
              alert('Раздел каталога в производстве северного бренда KRLA. Пожалуйста, посетите избранные товары!');
              setActiveScreen(Screen.FAVORITES);
            }}
            className="flex-1 border border-[#032117] hover:bg-[#eae7e7] text-[#032117] font-mono text-xs uppercase tracking-widest font-bold py-4 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles size={14} />
            КАТАЛОГ СТИЛЯ
          </button>
        </div>
      </div>
    </div>
  );
}
