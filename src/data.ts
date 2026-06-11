import { WishlistItem, Address, Order, Product } from './types';

export const INITIAL_WISHLIST: WishlistItem[] = [
  {
    id: 'fav-1',
    name: 'Структурированное шерстяное пальто',
    price: 850,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9l2gerKOtyw8rVrT_2QnC6lnqi_goFov3f_Rb2vV995Vfmlyz_lBwJjfg5dV9-wcWV_Dg9KFUvaRe1QzQsDBFut_Y4-tkje1Lf98Np_rbMGw-xjW8paG_Dn_KPCDZCpfUXL3L5IJspTc1mtT0IwhEmtmi11LAohV7hOghiR15-kYwDKjISEbvIJf5Z07iVXI2nj3fzXTYJVK-cdLa-RsCOHr8aFlcyNv7dr6N7APM_52Cmi7kM6ixnDgHQ1GBd5dO-xHJxeBbCA',
    spec: 'Угольный / Размер M',
    alt: 'Structured Tailored Wool Coat, Charcoal Gray, architectural silhouette'
  },
  {
    id: 'fav-2',
    name: 'Плотная футболка свободного кроя',
    price: 120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkI1Heg_ahvHBuOT1-QeffqtVPLumawFzyrgau9kLjrnS9mQZpvp7_rmZKfoPrznSyD73WZAn02IpvA_qmXwZVHZbo4tuf9K1lUdZiiFM-yQYszV4VloTh_e1sBhCVt-6vkNbcFJW73vbAvhnibT5y0icT3OAsf_2lgK5FtN7Sh99iFYzAYQrhfVktXPT20hHu_HUYudeZjghFc8mN2qSqrdnBNeIFAkYgwwU8O3K7EEVdZCWRcdYrYOoalRpGLjYddLpIVpxcoA',
    spec: 'Оптический белый / Размер L',
    alt: 'Premium heavyweight boxy cotton t-shirt, optical white, minimalist'
  },
  {
    id: 'fav-3',
    name: 'Техничные брюки-карго',
    price: 340,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrsB-83M6BbThP1XUZ6m1bYKVRT8xDnx-P3_O26f2B285sHkOjcWKNKogM6fxnXaniNBlW1sIOmToWXcH9xUih3wItUW_wGdmwdVEZqYCjaZTPEST0L4jRyFVFy6rcYeB-A_xHRP7m0YOo21rcpO0oMjLJ4uO2LklWqOucKf2MYa7bb_MzA9mo9EIVmX6_sH2gkZA265Qs4srilB8zpYCvKjcp3QCxWUF6qIr_-XbR1oP95EyjA7d2UblVkJkz2KQOjPz1AQTDKg',
    spec: 'Сланцевый / Размер 32',
    alt: 'Utilitarian rigid cargo trousers with clean geometric pockets'
  },
  {
    id: 'fav-4',
    name: 'Ботинки дерби на платформе',
    price: 480,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2bhQmSpRHxhI3G2lgiUVj1UCfHed2v_1liYmNUBcHyRoQZPbmbZVpOCglvceaCC4ABA6apsRYsznJL-_GFGMUqNXYv7S0WX7Vs0I9mrTGzCVghas8HGYcjVLyi9ElqcuwRYjq945vWL1YSvfokocVb1-9yI3fXhlcILN5LbAFl70Aagls-AC77S7RqTOI9fWK9SW7F9Xdjiw_OIN0JOMeLFOFQjcywKc4bhvQyH2Q-mKVAya8mAp17-RxuRGFFmlSPZ4lMHF1lQ',
    spec: 'Матовый черный / Размер 43',
    alt: 'Minimalist platform leather derby, heavy blocky sole, matte black finish'
  }
];

export const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    title: 'KRLA Archive Studio',
    isDefault: true,
    name: 'Aiden Pierce',
    street: '124 Brutalist Way',
    suite: 'Suite 900',
    city: 'Berlin',
    zip: '10115',
    country: 'Germany',
    phone: '+49 30 1234 5678'
  },
  {
    id: 'addr-2',
    title: 'Secondary Annex',
    isDefault: false,
    name: 'Aiden Pierce',
    street: '45 Industrial Row',
    suite: 'Warehouse C',
    city: 'London',
    zip: 'E2 8HD',
    country: 'United Kingdom',
    phone: '+44 20 7123 4567'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9021',
    date: '24 окт. 2024',
    total: 1250.00,
    status: 'ДОСТАВЛЕН',
    items: [
      { id: 'item-1', name: 'Структурированное шерстяное пальто', price: 850, size: 'M', color: 'Угольный' },
      { id: 'item-2', name: 'Техничные брюки-карго', price: 340, size: '32', color: 'Сланцевый' },
      { id: 'item-3', name: 'Носки северных ветров', price: 60, size: 'One Size', color: 'Серый меланж' }
    ]
  },
  {
    id: 'ORD-8842',
    date: '12 сент. 2024',
    total: 450.00,
    status: 'ОТПРАВЛЕН',
    items: [
      { id: 'item-4', name: 'Парусиновые брюки', price: 180, size: '32', color: 'Черный' },
      { id: 'item-5', name: 'Плотная футболка свободного кроя', price: 120, size: 'L', color: 'Оптический белый' },
      { id: 'item-6', name: 'Минималистичный ремень', price: 150, size: '95', color: 'Черный' }
    ]
  },
  {
    id: 'ORD-7193',
    date: '05 авг. 2024',
    total: 89.00,
    status: 'В ПРОИЗВОДСТВЕ',
    items: [
      { id: 'item-7', name: 'Удлиненная майка из рубчатого трикотажа', price: 89, size: 'L', color: 'Песочный' }
    ]
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Структурированное шерстяное пальто',
    price: 850,
    category: 'ВЕРХНЯЯ ОДЕЖДА',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9l2gerKOtyw8rVrT_2QnC6lnqi_goFov3f_Rb2vV995Vfmlyz_lBwJjfg5dV9-wcWV_Dg9KFUvaRe1QzQsDBFut_Y4-tkje1Lf98Np_rbMGw-xjW8paG_Dn_KPCDZCpfUXL3L5IJspTc1mtT0IwhEmtmi11LAohV7hOghiR15-kYwDKjISEbvIJf5Z07iVXI2nj3fzXTYJVK-cdLa-RsCOHr8aFlcyNv7dr6N7APM_52Cmi7kM6ixnDgHQ1GBd5dO-xHJxeBbCA',
    description: 'Пальто классического архитектурного кроя из плотной мериносовой шерсти северного прядения. Четкая линия плеч, скрытая супатная застежка и глубокие внутренние карманы.',
    colors: ['Угольный', 'Графит', 'Черный'],
    sizes: ['S', 'M', 'L', 'XL'],
    material: '100% Мериносовая шерсть',
    alt: 'Structured Tailored Wool Coat, Charcoal Gray, architectural silhouette'
  },
  {
    id: 'prod-2',
    name: 'Плотная футболка свободного кроя',
    price: 120,
    category: 'ТРИКОТАЖ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkI1Heg_ahvHBuOT1-QeffqtVPLumawFzyrgau9kLjrnS9mQZpvp7_rmZKfoPrznSyD73WZAn02IpvA_qmXwZVHZbo4tuf9K1lUdZiiFM-yQYszV4VloTh_e1sBhCVt-6vkNbcFJW73vbAvhnibT5y0icT3OAsf_2lgK5FtN7Sh99iFYzAYQrhfVktXPT20hHu_HUYudeZjghFc8mN2qSqrdnBNeIFAkYgwwU8O3K7EEVdZCWRcdYrYOoalRpGLjYddLpIVpxcoA',
    description: 'Базовая футболка оверсайз-силуэта из тяжелого хлопкового трикотажа плотностью 340г/м². Оптический белый пигмент, устойчивый к частым стиркам.',
    colors: ['Оптический белый', 'Песочный', 'Сланцевый'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '100% Хлопок пенье',
    alt: 'Premium heavyweight boxy cotton t-shirt, optical white, minimalist'
  },
  {
    id: 'prod-3',
    name: 'Техничные брюки-карго',
    price: 340,
    category: 'БРЮКИ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrsB-83M6BbThP1XUZ6m1bYKVRT8xDnx-P3_O26f2B285sHkOjcWKNKogM6fxnXaniNBlW1sIOmToWXcH9xUih3wItUW_wGdmwdVEZqYCjaZTPEST0L4jRyFVFy6rcYeB-A_xHRP7m0YOo21rcpO0oMjLJ4uO2LklWqOucKf2MYa7bb_MzA9mo9EIVmX6_sH2gkZA265Qs4srilB8zpYCvKjcp3QCxWUF6qIr_-XbR1oP95EyjA7d2UblVkJkz2KQOjPz1AQTDKg',
    description: 'Утилитарные брюки из сверхпрочного рипстопа с водоотталкивающим напылением. Геометричные плоские карманы, встроенный регулировочный пояс и эргономичные колени.',
    colors: ['Сланцевый', 'Черный', 'Олива'],
    sizes: ['28', '30', '32', '34', '36'],
    material: '80% Хлопок, 20% Технический Нейлон',
    alt: 'Utilitarian rigid cargo trousers with clean geometric pockets'
  },
  {
    id: 'prod-4',
    name: 'Ботинки дерби на платформе',
    price: 480,
    category: 'ОБУВЬ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2bhQmSpRHxhI3G2lgiUVj1UCfHed2v_1liYmNUBcHyRoQZPbmbZVpOCglvceaCC4ABA6apsRYsznJL-_GFGMUqNXYv7S0WX7Vs0I9mrTGzCVghas8HGYcjVLyi9ElqcuwRYjq945vWL1YSvfokocVb1-9yI3fXhlcILN5LbAFl70Aagls-AC77S7RqTOI9fWK9SW7F9Xdjiw_OIN0JOMeLFOFQjcywKc4bhvQyH2Q-mKVAya8mAp17-RxuRGFFmlSPZ4lMHF1lQ',
    description: 'Массивные туфли дерби ручной сборки. Матовая телячья кожа с водозащитной обработкой севера, высокая тракторная подошва EVA и анатомический супинатор.',
    colors: ['Матовый черный', 'Обувной песок'],
    sizes: ['41', '42', '43', '44', '45'],
    material: 'Натуральная кожа, Подошва EVA',
    alt: 'Minimalist platform leather derby, heavy blocky sole, matte black finish'
  },
  {
    id: 'prod-5',
    name: 'Удлиненная майка из рубчатого трикотажа',
    price: 89,
    category: 'ТРИКОТАЖ',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600',
    description: 'Длинная майка классического силуэта в плотный рубчик. Разработана как нижний технологичный слой или самостоятельный элемент теплого сезона KRLA.',
    colors: ['Песочный', 'Оптический белый', 'Черный'],
    sizes: ['S', 'M', 'L', 'XL'],
    material: '95% Хлопок, 5% Эластан',
    alt: 'Ribbed tank top premium beige color'
  },
  {
    id: 'prod-6',
    name: 'Минималистичный ремень KRLA',
    price: 150,
    category: 'АКСЕССУАРЫ',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
    description: 'Ремень из шорно-седельной кожи чепрачного реза с грубой шлифовкой граней. Черненая фурнитура оригинального литья.',
    colors: ['Черный', 'Коньячный'],
    sizes: ['85', '95', '105'],
    material: 'Натуральная кожа чепрак, Сталь',
    alt: 'Matte black heavy leather belt with minimal steel buckle'
  }
];
