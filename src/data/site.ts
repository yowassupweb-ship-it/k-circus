export type VenueId = 'theatre' | 'plyushchikha' | 'vdohnovenie' | 'strogino' | 'october' | 'estrada';

export interface Venue {
  id: VenueId;
  name: string;
  address: string;
  city: string;
  isHome: boolean;
}

export const VENUES: Record<VenueId, Venue> = {
  theatre: {
    id: 'theatre',
    name: 'Театр кошек Куклачёва',
    address: 'Кутузовский проспект, 25',
    city: 'Москва',
    isHome: true,
  },
  plyushchikha: {
    id: 'plyushchikha',
    name: 'Театральный центр «На Плющихе»',
    address: 'ул. Плющиха, д. 64/6, стр. 1',
    city: 'Москва',
    isHome: false,
  },
  vdohnovenie: {
    id: 'vdohnovenie',
    name: 'КЦ «Вдохновение»',
    address: 'Литовский бульвар, 7',
    city: 'Москва',
    isHome: false,
  },
  strogino: {
    id: 'strogino',
    name: 'КЦ «Строгино»',
    address: 'ул. Маршала Катукова, 8',
    city: 'Москва',
    isHome: false,
  },
  october: {
    id: 'october',
    name: 'БКЗ «Октябрьский»',
    address: 'Лиговский проспект, 6',
    city: 'Санкт-Петербург',
    isHome: false,
  },
  estrada: {
    id: 'estrada',
    name: 'Театр Эстрады',
    address: 'Берсеневская наб., 20/2',
    city: 'Москва',
    isHome: false,
  },
};

export const VENUE_ORDER: VenueId[] = ['theatre', 'plyushchikha', 'vdohnovenie', 'strogino', 'estrada', 'october'];

export const SITE = {
  name: 'Театр кошек Куклачёва',
  legalName: 'ГБУК г. Москвы «Театр кошек Куклачёва»',
  legalNameFull:
    'Государственное бюджетное учреждение культуры города Москвы «Театр кошек Куклачёва» (ГБУК г. Москвы «Театр кошек Куклачёва»)',
  description:
    'Официальный сайт Театра кошек Куклачёва: афиша спектаклей, билеты, гастроли, история театра, труппа, экскурсии, магазин книг и специальный проект «Кошки Донбасса».',
  founded: 1990,
  addressShort: 'Москва, Кутузовский проспект, 25',
  addressFull: '121151, г. Москва, Кутузовский проспект, д. 25',
  phone: '+7 (499) 243-40-05',
  phoneHref: 'tel:+74992434005',
  phoneCashier: '+7 (499) 249-29-07',
  phoneCashierHref: 'tel:+74992492907',
  email: 'teatrkuklacheva@mail.ru',
  emailAdmin: 'tkk-69@mail.ru',
  telegram: 'https://t.me/dkuklachev',
  vk: 'https://vk.com/club37179043',
  tickets: 'https://tickets.mos.ru/widget/list?agent_id=museum301_notmos&system_name=yusya',
  refundUrl: 'https://tickets.mos.ru/widget/return/registration',
  refundQr: '/assets/img/ticket-refund-qr-20261216.png',
  culture: 'https://www.mos.ru/kultura/',
  cultureContacts: 'https://www.mos.ru/kultura/contacts/',
  busGov: 'https://bus.gov.ru/info-card/449230',
  mapEmbed:
    'https://maps.google.com/maps?f=q&source=s_q&hl=ru&geocode=&q=%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D1%8F,+%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0,+%D0%9A%D1%83%D1%82%D1%83%D0%B7%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9+%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82+25&z=15&ll=55.74393,37.546852&output=embed',
  mapLink: 'https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%9A%D1%83%D1%82%D1%83%D0%B7%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2C%2025&z=16',
  wellfond: 'http://www.wellfond.ru/',
  online: 'https://online.kuklachev.ru/live/',
  telegramChannel: 'https://t.me/dkuklachev',
} as const;
