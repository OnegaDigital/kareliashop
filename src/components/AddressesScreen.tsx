import React, { useState } from 'react';
import { Address } from '../types';
import { Plus, Edit, Trash2, CheckCircle, X, MapPin, Phone } from 'lucide-react';

interface AddressesScreenProps {
  addresses: Address[];
  onSetDefault: (id: string) => void;
  onDeleteAddress: (id: string) => void;
  onAddAddress: (address: Address) => void;
  onUpdateAddress: (address: Address) => void;
}

export default function AddressesScreen({
  addresses,
  onSetDefault,
  onDeleteAddress,
  onAddAddress,
  onUpdateAddress
}: AddressesScreenProps) {
  // Modal states for CRUD operations
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  // Form input bindings
  const [title, setTitle] = useState('');
  const [fullName, setFullName] = useState('');
  const [street, setStreet] = useState('');
  const [suite, setSuite] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');

  const handleOpenAdd = () => {
    setEditingAddress(null);
    setTitle('');
    setFullName('');
    setStreet('');
    setSuite('');
    setCity('');
    setZip('');
    setCountry('');
    setPhone('');
    setShowFormModal(true);
  };

  const handleOpenEdit = (address: Address) => {
    setEditingAddress(address);
    setTitle(address.title);
    setFullName(address.name);
    setStreet(address.street);
    setSuite(address.suite || '');
    setCity(address.city);
    setZip(address.zip);
    setCountry(address.country);
    setPhone(address.phone);
    setShowFormModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const addressData: Address = {
      id: editingAddress ? editingAddress.id : 'addr-' + Date.now(),
      title,
      isDefault: editingAddress ? editingAddress.isDefault : addresses.length === 0,
      name: fullName,
      street,
      suite: suite || undefined,
      city,
      zip,
      country,
      phone
    };

    if (editingAddress) {
      onUpdateAddress(addressData);
    } else {
      onAddAddress(addressData);
    }

    setShowFormModal(false);
  };

  return (
    <div className="p-6 md:p-12 w-full flex flex-col gap-8">
      
      {/* Search / Filter Utility bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-[#032117] gap-4">
        <div>
          <p className="text-sm text-[#5c5f60] max-w-lg">
            Управляйте адресами доставки и выставления счетов. Обеспечьте точность для оптимизации выполнения заказов.
          </p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="bg-[#032117] text-white font-mono text-xs uppercase tracking-widest px-6 py-4 border border-[#032117] hover:bg-transparent hover:text-[#032117] transition-all flex items-center justify-center gap-2 group cursor-pointer"
        >
          <Plus size={16} className="group-hover:rotate-90 transition-transform duration-300" />
          ДОБАВИТЬ АДРЕС
        </button>
      </div>

      {/* Grid Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {addresses.map((address) => (
          <article 
            key={address.id} 
            className={`border border-[#032117] bg-white p-6 md:p-8 flex flex-col relative group transition-colors duration-200 min-h-[300px] ${
              address.isDefault ? 'ring-1 ring-[#032117]' : 'hover:bg-[#f6f3f2]/30'
            }`}
          >
            {address.isDefault && (
              <div className="absolute top-0 right-0 bg-[#032117] text-white font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 border-b border-l border-[#032117] font-semibold">
                Основной адрес
              </div>
            )}

            <div className="flex-grow flex flex-col gap-4">
              <h3 className="font-display font-black text-lg text-[#032117] uppercase tracking-tight">
                {address.title}
              </h3>
              
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#1c1b1b]">{address.name}</p>
                <address className="text-sm text-[#1c1b1b] not-italic flex flex-col gap-0.5">
                  <span>{address.street}</span>
                  {address.suite && <span>{address.suite}</span>}
                  <span>{address.city}, {address.zip}</span>
                  <span>{address.country}</span>
                </address>
              </div>

              <div className="mt-auto pt-3 text-xs text-[#5c5f60] flex items-center gap-1.5 border-t border-dashed border-[#c1c8c3]">
                <Phone size={13} />
                <span>{address.phone}</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex justify-between items-center pt-4 mt-6 border-t border-[#032117]">
              <div className="flex gap-2">
                <button 
                  onClick={() => handleOpenEdit(address)}
                  title="Редактировать адрес"
                  className="p-2 border border-transparent hover:border-[#032117] hover:bg-neutral-50 transition-colors text-[#032117]"
                >
                  <Edit size={14} />
                </button>
                {!address.isDefault && (
                  <button 
                    onClick={() => onDeleteAddress(address.id)}
                    title="Удалить адрес"
                    className="p-2 border border-transparent hover:border-red-600 hover:text-red-600 hover:bg-red-50 transition-colors text-[#5c5f60]"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>

              {!address.isDefault && (
                <button 
                  onClick={() => onSetDefault(address.id)}
                  className="font-mono text-[10px] uppercase text-[#5c5f60] hover:text-[#032117] transition-all underline underline-offset-4"
                >
                  Сделать основным
                </button>
              )}
            </div>
          </article>
        ))}

        {/* Empty add card */}
        <button 
          onClick={handleOpenAdd}
          className="border border-[#032117] border-dashed bg-[#fcf9f8] p-6 md:p-8 flex flex-col items-center justify-center min-h-[300px] cursor-pointer hover:bg-[#032117] hover:text-[#fcf9f8] group transition-all"
        >
          <div className="w-12 h-12 border border-[#032117] group-hover:border-white flex items-center justify-center mb-4 transition-colors">
            <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
          </div>
          <span className="font-mono text-xs uppercase tracking-widest font-bold">
            Добавить адрес
          </span>
        </button>
      </div>

      {/* CRUD Add/Edit Address Form Modal */}
      {showFormModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-lg bg-[#fcf9f8] border border-[#032117] p-6 md:p-8 relative">
            <button 
              onClick={() => setShowFormModal(false)}
              className="absolute top-4 right-4 p-2 text-[#032117] hover:bg-slate-100"
              aria-label="Закрыть"
            >
              <X size={20} />
            </button>

            <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#032117] border-b border-[#032117] pb-2 mb-6">
              {editingAddress ? 'Редактировать адрес' : 'Добавить новый адрес'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Title */}
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]" htmlFor="addr-title">
                    Название адреса (например: Home, Studio)
                  </label>
                  <input 
                    id="addr-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full bg-white border border-[#032117] p-2.5 text-sm"
                    placeholder="KRLA Archive Studio"
                  />
                </div>

                {/* Full name */}
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]" htmlFor="addr-name">
                    ФИО получателя
                  </label>
                  <input 
                    id="addr-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="w-full bg-white border border-[#032117] p-2.5 text-sm"
                    placeholder="Aiden Pierce"
                  />
                </div>

                {/* Street */}
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]" htmlFor="addr-street">
                    Улица и дом
                  </label>
                  <input 
                    id="addr-street"
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    required
                    className="w-full bg-white border border-[#032117] p-2.5 text-sm"
                    placeholder="124 Brutalist Way"
                  />
                </div>

                {/* Suite */}
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]" htmlFor="addr-suite">
                    Квартира / Офис (необязательно)
                  </label>
                  <input 
                    id="addr-suite"
                    type="text"
                    value={suite}
                    onChange={(e) => setSuite(e.target.value)}
                    className="w-full bg-white border border-[#032117] p-2.5 text-sm"
                    placeholder="Suite 900 / App 12"
                  />
                </div>

                {/* City */}
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]" htmlFor="addr-city">
                    Город
                  </label>
                  <input 
                    id="addr-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="w-full bg-white border border-[#032117] p-2.5 text-sm"
                    placeholder="Berlin"
                  />
                </div>

                {/* Zip */}
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]" htmlFor="addr-zip">
                    Почтовый индекс
                  </label>
                  <input 
                    id="addr-zip"
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    required
                    className="w-full bg-white border border-[#032117] p-2.5 text-sm"
                    placeholder="10115"
                  />
                </div>

                {/* Country */}
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]" htmlFor="addr-country">
                    Страна
                  </label>
                  <input 
                    id="addr-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                    className="w-full bg-white border border-[#032117] p-2.5 text-sm"
                    placeholder="Germany"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#032117]" htmlFor="addr-phone">
                    Номер телефона получателя
                  </label>
                  <input 
                    id="addr-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-white border border-[#032117] p-2.5 text-sm"
                    placeholder="+49 30 1234 5678"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#032117] flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setShowFormModal(false)}
                  className="bg-white border border-[#032117] text-[#032117] font-mono text-xs uppercase px-4 py-3 hover:bg-neutral-100"
                >
                  ОТМЕНА
                </button>
                <button 
                  type="submit"
                  className="bg-[#032117] text-white font-mono text-xs uppercase px-6 py-3 hover:bg-neutral-900"
                >
                  СОХРАНИТЬ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
