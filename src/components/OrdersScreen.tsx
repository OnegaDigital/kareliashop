import React, { useState } from 'react';
import { Order, Screen } from '../types';
import { X, Calendar, DollarSign, Package, Eye, ArrowLeft, ArrowRight, ChevronRight, ShoppingBag } from 'lucide-react';

interface OrdersScreenProps {
  orders: Order[];
  setActiveScreen: (screen: Screen) => void;
}

export default function OrdersScreen({ orders, setActiveScreen }: OrdersScreenProps) {
  const [filter, setFilter] = useState('ALL'); // 'ALL', '30DAYS', '2023', 'PRODUCTION'
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [page, setPage] = useState(1);

  // Filter orders
  const filteredOrders = orders.filter(order => {
    if (filter === '30DAYS') {
      return order.id === 'ORD-9021'; // Simulate last 30 days
    }
    if (filter === '2023') {
      return false; // Simulate no orders in 2023
    }
    if (filter === 'PRODUCTION') {
      return order.status === 'В ПРОИЗВОДСТВЕ';
    }
    return true; // ALL
  });

  const getStatusStyle = (status: Order['status']) => {
    switch (status) {
      case 'ДОСТАВЛЕН':
        return 'bg-[#032117] text-white border-[#032117]';
      case 'ОТПРАВЛЕН':
        return 'bg-transparent text-[#032117] border-[#032117]';
      case 'В ПРОИЗВОДСТВЕ':
        return 'bg-transparent text-[#5c5f60] border-[#c1c8c3]';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="p-6 md:p-12 w-full flex flex-col gap-8">
      
      {/* Search / Filter Utility bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-[#032117] gap-4">
        <div>
          <p className="text-sm text-[#5c5f60]">
            Просматривайте свои прошлые покупки и отслеживайте текущие доставки.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#5c5f60]">
            Фильтр:
          </span>
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-transparent border border-[#032117] rounded-none px-4 py-2 font-mono text-xs uppercase text-[#1c1b1b] pr-8 cursor-pointer focus:ring-1 focus:ring-[#032117]"
            style={{
              backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg xmlns='http://www.w3.org/2000/svg' width='292.4' height='292.4'%3E%3Cpath fill='%23032117' d='M287 69.4a17.6 17.6 0 0 0-13-5.4H18.4c-5 0-9.3 1.8-12.9 5.4A17.6 17.6 0 0 0 0 82.2c0 5 1.8 9.3 5.4 12.9l128 127.9c3.6 3.6 7.8 5.4 12.8 5.4s9.2-1.8 12.8-5.4L287 95c3.5-3.5 5.4-7.8 5.4-12.8 0-5-1.9-9.2-5.5-12.8z'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right .7rem top 50%',
              backgroundSize: '.6rem auto'
            }}
          >
            <option value="ALL">Все заказы</option>
            <option value="30DAYS">Последние 30 дней</option>
            <option value="PRODUCTION">В производстве</option>
            <option value="2023">Архив 2023</option>
          </select>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-[#c1c8c3] flex flex-col items-center justify-center gap-4">
          <Package className="text-[#5c5f60]/60" size={36} />
          <p className="text-sm font-mono uppercase tracking-widest text-[#5c5f60]">Нет заказов по выбранному фильтру</p>
          <button onClick={() => setFilter('ALL')} className="text-xs uppercase underline tracking-wider text-[#032117] font-bold">Сбросить фильтр</button>
        </div>
      ) : (
        <div className="flex flex-col gap-0 w-full overflow-x-auto">
          {/* Table Header (Desktop) */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 border-b border-[#032117] text-[#5c5f60] font-mono text-[10px] uppercase tracking-widest">
            <div className="col-span-3">Номер заказа</div>
            <div className="col-span-3">Дата</div>
            <div className="col-span-2">Сумма</div>
            <div className="col-span-2">Статус</div>
            <div className="col-span-2 text-right">Действие</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-[#c1c8c3]">
            {filteredOrders.map((order) => (
              <div 
                key={order.id}
                className="group flex flex-col md:grid md:grid-cols-12 md:items-center gap-2 md:gap-4 py-5 px-2 md:px-4 hover:bg-slate-50 transition-colors cursor-pointer"
                onClick={() => setSelectedOrder(order)}
              >
                {/* ID */}
                <div className="flex justify-between items-center md:col-span-3">
                  <span className="md:hidden font-mono text-[10px] uppercase text-[#5c5f60]">Номер заказа</span>
                  <span className="font-display font-bold text-[#1c1b1b] group-hover:text-[#032117] transition-all">
                    #{order.id}
                  </span>
                </div>

                {/* Date */}
                <div className="flex justify-between items-center md:col-span-3">
                  <span className="md:hidden font-mono text-[10px] uppercase text-[#5c5f60]">Дата</span>
                  <span className="text-sm text-[#1c1b1b]">{order.date}</span>
                </div>

                {/* Price */}
                <div className="flex justify-between items-center md:col-span-2">
                  <span className="md:hidden font-mono text-[10px] uppercase text-[#5c5f60]">Сумма</span>
                  <span className="text-sm font-bold text-[#1c1b1b]">${order.total.toFixed(2)}</span>
                </div>

                {/* Status */}
                <div className="flex justify-between items-center md:col-span-2">
                  <span className="md:hidden font-mono text-[10px] uppercase text-[#5c5f60]">Статус</span>
                  <span className={`inline-flex items-center justify-center px-3 py-1 border text-[10px] uppercase font-mono tracking-widest font-semibold ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                {/* Action */}
                <div className="flex justify-end md:col-span-2 mt-2 md:mt-0">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOrder(order);
                    }}
                    className="font-mono text-xs uppercase text-[#1c1b1b] border-b border-[#032117] pb-0.5 hover:text-[#5c5f60] hover:border-[#5c5f60] transition-colors flex items-center gap-1"
                  >
                    <Eye size={12} /> Подробнее
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Minimalist Pagination */}
          <div className="mt-8 flex justify-center items-center gap-6">
            <button 
              disabled={page === 1}
              onClick={() => alert('Уже первая страница')}
              className="font-mono text-xs uppercase text-[#5c5f60] hover:text-[#032117] transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              Назад
            </button>
            <span className="font-mono text-xs text-[#032117] font-semibold">1 / 1</span>
            <button 
              onClick={() => alert('Это единственная демонстрационная страница')}
              className="font-mono text-xs uppercase text-[#032117] border-b border-[#032117] pb-0.5 hover:text-[#5c5f60] hover:border-[#5c5f60] transition-colors"
            >
              Вперед
            </button>
          </div>
        </div>
      )}

      {/* Order Details Drawer Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-end z-50 p-4">
          <div className="w-full max-w-md bg-[#fcf9f8] h-full border border-[#032117] flex flex-col relative animate-slide-in p-6">
            <button 
              onClick={() => setSelectedOrder(null)}
              className="absolute top-4 right-4 p-2 text-[#032117] hover:bg-slate-100"
              aria-label="Close drawer"
            >
              <X size={20} />
            </button>

            <div className="border-b border-[#032117] pb-4 mb-4 mt-6">
              <span className="bg-[#032117] text-white text-[9px] font-mono uppercase tracking-widest px-2 py-1 font-semibold leading-none">
                Детализация
              </span>
              <h3 className="font-display font-bold text-2xl uppercase text-[#032117] mt-2">
                Заказ #{selectedOrder.id}
              </h3>
              <p className="text-xs text-[#5c5f60] mt-1">Оформлен: {selectedOrder.date}</p>
            </div>

            <div className="flex-grow overflow-y-auto pr-1 flex flex-col gap-4">
              <div className="text-xs uppercase font-mono tracking-wider font-bold text-[#032117] border-b border-[#c1c8c3] pb-1">
                Состав заказа:
              </div>
              <div className="divide-y divide-[#c1c8c3] border-b border-[#c1c8c3]">
                {selectedOrder.items.map((item) => (
                  <div key={item.id} className="py-3 flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase text-[#1c1b1b]">{item.name}</h4>
                      <p className="text-[10px] text-[#5c5f60] uppercase mt-0.5">
                        Цвет: {item.color} | Размер: {item.size}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold">${item.price}</span>
                  </div>
                ))}
              </div>

              {/* Status and summary details */}
              <div className="bg-[#f0eded] p-4 flex flex-col gap-2 border border-[#c1c8c3] mt-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="uppercase text-[#5c5f60] font-mono leading-none">Статус</span>
                  <span className="font-mono uppercase font-bold text-[#032117]">{selectedOrder.status}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-t border-[#c1c8c3]/40 pt-2 grid-cols-2">
                  <span className="uppercase text-[#5c5f60] font-mono">Доставка</span>
                  <span className="font-mono text-[#032117] font-bold">Standard (Бесплатно)</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#032117] pt-4 mt-4">
              <div className="flex justify-between items-center font-display font-extrabold text-lg uppercase tracking-tight text-[#032117] mb-4">
                <span>Итог к оплате</span>
                <span>${selectedOrder.total.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => alert(`Кассовый чек и инвойс по заказу #${selectedOrder.id} отправлены на вашу почту.`)}
                className="w-full bg-[#032117] text-white py-3 font-mono text-xs uppercase tracking-widest font-bold hover:bg-[#1c1b1b] transition-colors"
              >
                СКАЧАТЬ ИНВОЙС (PDF)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
