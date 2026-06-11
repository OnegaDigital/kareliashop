export enum Screen {
  CATALOG = 'CATALOG',
  LOGIN = 'LOGIN',
  FAVORITES = 'FAVORITES',
  ORDERS = 'ORDERS',
  SETTINGS = 'SETTINGS',
  ADDRESSES = 'ADDRESSES',
  CHECKOUT = 'CHECKOUT',
  ERROR_404 = 'ERROR_404',
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'ВЕРХНЯЯ ОДЕЖДА' | 'ТРИКОТАЖ' | 'БРЮКИ' | 'ОБУВЬ' | 'АКСЕССУАРЫ';
  description: string;
  colors: string[];
  sizes: string[];
  material: string;
  alt: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  spec: string;
  alt: string;
}

export interface OrderDetail {
  id: string;
  name: string;
  price: number;
  size: string;
  color: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'ДОСТАВЛЕН' | 'ОТПРАВЛЕН' | 'В ПРОИЗВОДСТВЕ';
  items: OrderDetail[];
}

export interface Address {
  id: string;
  title: string;
  isDefault: boolean;
  name: string;
  street: string;
  suite?: string;
  city: string;
  zip: string;
  country: string;
  phone: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  imageAlt: string;
}
