import React, { useState } from 'react';
import { Screen, CartItem } from '../types';
import { Lock, ShoppingBag, CreditCard, CheckCircle2, Ticket, Sparkles, MapPin, Phone, User, Calendar } from 'lucide-react';

interface CheckoutScreenProps {
  cartItems: CartItem[];
  onClearCart: () => void;
  setActiveScreen: (screen: Screen) => void;
  onAddMockOrder: (orderTotal: number, itemNames: string[]) => void;
}

export default function CheckoutScreen({
  cartItems,
  onClearCart,
  setActiveScreen,
  onAddMockOrder
}: CheckoutScreenProps) {
  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  
  // Form Binding Fields
  const [fio, setFio] = useState('Aiden Pierce');
  const [phone, setPhone] = useState('+1 (555) 019-2834');
  const [city, setCity] = useState('Berlin');
  const [address, setAddress] = useState('124 Brutalist Way, Suite 900');

  const [cardName, setCardName] = useState('AIDEN PIERCE');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4321');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('124');

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);

  // checkout submission success
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState('');

  // default items inside checkout if cart was empty
  const defaultItems: CartItem[] = [
    {
      id: 'default-1',
      name: 'ПЛОТНОЕ ШЕРСТЯНОЕ ПАЛЬТО',
      price: 450,
      size: 'L',
      color: 'Лесной',
      quantity: 1,
      imageAlt: 'Forest Green Wool Coat close-up studio shot'
    },
    {
      id: 'default-2',
      name: 'ПАРУСИНОВЫЕ БРЮКИ',
      price: 180,
      size: '32',
      color: 'Черный',
      quantity: 1,
      imageAlt: 'Structured black canvas trousers'
    }
  ];

  const activeItems = cartItems.length > 0 ? cartItems : defaultItems;

  const subtotal = activeItems.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
  const shippingCost = shippingMethod === 'standard' ? 0 : 25;
  const discountAmount = subtotal * discountPercent;
  const total = subtotal + shippingCost - discountAmount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'NORTHERN' || promoCode.toUpperCase() === 'KRLA') {
      setPromoApplied(true);
      setDiscountPercent(0.1); // 10% discount
    } else {
      alert('Неверный промокод. Попробуйте "KRLA" или "NORTHERN"');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fio || !phone || !city || !address) {
      alert('Пожалуйста, заполните контактные данные!');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const generatedCode = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
      setCreatedOrderId(generatedCode);
      setOrderComplete(true);

      // Add to layout order history
      const itemNames = activeItems.map(i => i.name);
      onAddMockOrder(total, itemNames);
      onClearCart();
    }, 1500);
  };

  if (orderComplete) {
    return (
      <div className="flex-grow flex items-center justify-center py-20 px-6 md:px-12 brutalist-grid">
        <div className="w-full max-w-xl bg-white border border-[#032117] p-8 md:p-12 text-center flex flex-col items-center gap-6 relative">
          <div className="absolute top-0 left-0 w-2 h-2 border-b border-r border-[#032117]"></div>
          <div className="absolute top-0 right-0 w-2 h-2 border-b border-l border-[#032117]"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 border-t border-r border-[#032117]"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-t border-l border-[#032117]"></div>

          <div className="w-16 h-16 rounded-full bg-[#032117] text-white flex items-center justify-center">
            <CheckCircle2 size={36} />
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] bg-[#032117] text-white px-2 py-1 font-bold uppercase tracking-widest">
              Заказ Успешно Создан
            </span>
            <h2 className="font-display font-extrabold text-3xl text-[#032117] uppercase tracking-tighter pt-2">
              СПАСИБО ЗА ЗАКАЗ
            </h2>
            <p className="font-mono text-sm font-semibold text-[#032117]">
              ИНВОЙС ID: #{createdOrderId}
            </p>
            <p className="text-xs text-[#5c5f60] max-w-md mx-auto">
              Мы отправили вам подтверждение заказа и информацию об отслеживании доставки на указанную электронную почту.
            </p>
          </div>

          {/* Minimalist receipt visualizer */}
          <div className="w-full border border-dashed border-[#032117] bg-[#fcf9f8] p-6 text-left space-y-4">
            <div className="flex justify-between items-center text-xs font-mono font-bold uppercase tracking-wider text-[#032117]">
              <span>Детали Получателя:</span>
              <span>{fio}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-[#5c5f60] font-mono border-t border-[#c1c8c3]/40 pt-2">
              <span>Доставка:</span>
              <span className="uppercase">{shippingMethod === 'standard' ? 'Стандартная (3-5 дней)' : 'Экспресс (1-2 дня)'}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-[#5c5f60] font-mono">
              <span>Адрес назначения:</span>
              <span>{city}, {address}</span>
            </div>
            <div className="flex justify-between items-center text-sm font-bold text-[#032117] border-t border-[#032117] pt-2">
              <span>Итого Списано:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button 
              onClick={() => setActiveScreen(Screen.ORDERS)}
              className="flex-1 bg-[#032117] text-white py-4 font-mono text-xs uppercase tracking-widest font-bold hover:bg-neutral-900 transition-colors"
            >
              ПОСМОТРЕТЬ ЗАКАЗЫ
            </button>
            <button 
              onClick={() => setActiveScreen(Screen.FAVORITES)}
              className="flex-1 border border-[#032117] text-[#032117] py-4 font-mono text-xs uppercase tracking-widest font-bold hover:bg-[#eae7e7] transition-colors"
            >
              ВЕРНУТЬСЯ В МАГАЗИН
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-12 w-full">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Column forms */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-10">
          
          <form onSubmit={handleCheckoutSubmit} className="space-y-12">
            
            {/* Contact Information */}
            <section className="space-y-4">
              <h2 className="font-display font-semibold text-lg uppercase tracking-wider text-[#032117] border-b border-[#032117] pb-2">
                Контактные данные
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="checkout-fio">
                    <User size={12} /> ФИО получателя
                  </label>
                  <input 
                    id="checkout-fio"
                    type="text"
                    value={fio}
                    onChange={(e) => setFio(e.target.value)}
                    required
                    className="w-full bg-transparent border border-[#032117] p-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="checkout-phone">
                    <Phone size={12} /> Телефон
                  </label>
                  <input 
                    id="checkout-phone"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-transparent border border-[#032117] p-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="checkout-city">
                    <MapPin size={12} /> Город назначения
                  </label>
                  <input 
                    id="checkout-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="w-full bg-transparent border border-[#032117] p-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="checkout-address">
                    <MapPin size={12} /> Точный Адрес доставки
                  </label>
                  <input 
                    id="checkout-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    className="w-full bg-transparent border border-[#032117] p-3 text-sm"
                  />
                </div>
              </div>
            </section>

            {/* Shipping details */}
            <section className="space-y-4">
              <h2 className="font-display font-semibold text-lg uppercase tracking-wider text-[#032117] border-b border-[#032117] pb-2">
                Доставка
              </h2>
              <div className="flex flex-col gap-3">
                {/* Standard option */}
                <label 
                  onClick={() => setShippingMethod('standard')}
                  className={`flex items-center justify-between p-4 border cursor-pointer hover:bg-slate-50 transition-all ${
                    shippingMethod === 'standard' ? 'border-[#032117] bg-[#f0eded]/40' : 'border-[#c1c8c3]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input 
                      type="radio" 
                      name="shippingMethod"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                      className="text-[#032117] focus:ring-[#032117]"
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-[#032117] uppercase">Стандартная доставка</span>
                      <span className="text-[10px] text-[#5c5f60] uppercase mt-0.5">3-5 рабочих дней</span>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#032117]">Бесплатно</span>
                </label>

                {/* Express option */}
                <label 
                  onClick={() => setShippingMethod('express')}
                  className={`flex items-center justify-between p-4 border cursor-pointer hover:bg-slate-50 transition-all ${
                    shippingMethod === 'express' ? 'border-[#032117] bg-[#f0eded]/40' : 'border-[#c1c8c3]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input 
                      type="radio" 
                      name="shippingMethod"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                      className="text-[#032117] focus:ring-[#032117]"
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-[#032117] uppercase">Экспресс-доставка</span>
                      <span className="text-[10px] text-[#5c5f60] uppercase mt-0.5">1-2 рабочих дня</span>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#032117]">$25</span>
                </label>
              </div>
            </section>

            {/* Payment Options */}
            <section className="space-y-4">
              <h2 className="font-display font-semibold text-lg uppercase tracking-wider text-[#032117] border-b border-[#032117] pb-2">
                Оплата
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 md:col-span-1">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="checkout-cardname">
                    <User size={12} /> Имя на карте
                  </label>
                  <input 
                    id="checkout-cardname"
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    className="w-full bg-transparent border border-[#032117] p-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1 md:col-span-1">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="checkout-cardnumber">
                    <CreditCard size={12} /> Номер карты
                  </label>
                  <input 
                    id="checkout-cardnumber"
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    maxLength={19}
                    className="w-full bg-transparent border border-[#032117] p-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="checkout-expiry">
                    <Calendar size={12} /> Срок действия
                  </label>
                  <input 
                    id="checkout-expiry"
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    required
                    placeholder="ММ/ГГ"
                    className="w-full bg-transparent border border-[#032117] p-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117] flex items-center gap-1.5" htmlFor="checkout-cvv">
                    <Lock size={12} /> CVV
                  </label>
                  <input 
                    id="checkout-cvv"
                    type="password"
                    maxLength={3}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    required
                    placeholder="123"
                    className="w-full bg-transparent border border-[#032117] p-3 text-sm"
                  />
                </div>
              </div>
            </section>

            {/* promo actions */}
            <div className="border border-[#032117] p-4 flex gap-3 h-fit items-end">
              <div className="flex-grow flex flex-col gap-1">
                <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#5c5f60] flex items-center gap-1" htmlFor="promo-inp">
                  <Ticket size={12} /> Промокод
                </label>
                <input 
                  id="promo-inp"
                  type="text"
                  placeholder="ВВЕДИТЕ KRLA ИЛИ NORTHERN"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full bg-white border border-[#c1c8c3] p-2 text-xs"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyPromo}
                className="bg-[#032117] text-white font-mono text-xs uppercase px-4 py-2.5 hover:bg-neutral-800"
              >
                ПРИМЕНИТЬ
              </button>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#032117] hover:bg-neutral-900 text-white py-4 font-mono text-sm tracking-widest font-bold uppercase transition-all duration-200 flex items-center justify-center gap-3"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent animate-spin inline-block rounded-full"></span>
                  ОФОРМЛЯЕМ ЗАКАЗ...
                </>
              ) : (
                <>
                  ОФОРМИТЬ ЗАКАЗ - ${total.toFixed(2)}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column Checkout list sticky summaries */}
        <div className="md:col-span-5 lg:col-span-4 relative">
          <div className="sticky top-24 bg-[#f0eded]/40 border border-[#032117] p-6 lg:p-8 flex flex-col gap-6">
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#032117] border-b border-[#032117] pb-2 flex items-center justify-between">
              <span>Состав заказа</span>
              <ShoppingBag size={16} />
            </h2>

            {/* Render Items */}
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1 divide-y divide-[#c1c8c3]/60">
              {activeItems.map((item, idx) => (
                <div key={item.id} className={`flex justify-between items-start gap-4 ${idx > 0 ? 'pt-4' : ''}`}>
                  <div className="flex gap-3">
                    <div className="w-12 h-16 bg-[#eae7e7] flex-shrink-0 flex items-center justify-center border border-[#032117]/10">
                      <span className="text-[10px] font-mono text-[#5c5f60]">P_IMAGE</span>
                    </div>
                    <div>
                      <h4 className="text-xs font-black uppercase text-[#1c1b1b] leading-tight select-all">
                        {item.name}
                      </h4>
                      <p className="text-[9px] text-[#5c5f60] uppercase mt-1">
                        Размер: {item.size} | Цвет: {item.color}
                      </p>
                      <p className="text-[9px] font-mono text-[#032117] mt-0.5">
                        Кол-во: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#1c1b1b]">
                    ${item.price}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-[#032117] pt-4 flex flex-col gap-2">
              <div className="flex justify-between font-mono text-xs text-[#5c5f60]">
                <span>Подытог</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between font-mono text-xs text-green-700 font-bold">
                  <span className="flex items-center gap-1"><Sparkles size={12} /> Промокод KRLA (10%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-mono text-xs text-[#5c5f60]">
                <span>Доставка</span>
                <span>{shippingCost === 0 ? 'Бесплатно' : `$${shippingCost}`}</span>
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-[#032117] pt-4 font-display font-black text-xl uppercase tracking-tighter text-[#032117]">
              <span>Итого</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#5c5f60] mt-2 font-mono uppercase tracking-wider">
              <Lock size={12} fill="currentColor" />
              <span>Безопасное зашифрованное оформление</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
