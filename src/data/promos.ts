export interface PromoSlide {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  href: string;
  cta: string;
}

export const PROMOS: PromoSlide[] = [
  {
    id: 'benefis',
    eyebrow: 'Бенефис · 27 и 28 февраля',
    title: '«Самый добрый клоун»',
    text: 'Юрий Куклачёв, звёзды эстрады и 200 кошек на сцене Театра Эстрады.',
    image: '/uploads/slider/64c26082516d1c8bb584ea7c7617ee25.jpg',
    href: '/shows/benefis-moskva',
    cta: 'О бенефисе',
  },
  {
    id: 'shaferan',
    eyebrow: '13 февраля 2027 · Театр Эстрады',
    title: '«Мы желаем счастья вам»',
    text: 'Музыкальный вечер к 95-летию поэта-песенника Игоря Шаферана.',
    image: '/uploads/slider/13c22ecd0750843ddbea138664e594eb.jpg',
    href: '/shows/my-zhelaem-schastya-vam',
    cta: 'О вечере',
  },
  {
    id: 'shop',
    eyebrow: 'Книжный магазин театра',
    title: 'Книги с автографом',
    text: '«Уроки доброты» и другие книги Юрия и Дмитрия Куклачёвых.',
    image: '/uploads/slider/fc4710c69903756c990b4138be7cc26c.jpg',
    href: '/shop',
    cta: 'В магазин',
  },
];

export const TELEGRAM_POSTERS: { image: string; alt: string }[] = [
  { image: '/uploads/af/dfeb697a018fd09696ae5de19e988956.jpg', alt: 'Афиша бенефиса «Самый добрый клоун»' },
  { image: '/uploads/af/0b7d8897a114d04147b76ba535e0f7ec.jpg', alt: 'Афиша шоу Cats Show' },
  { image: '/uploads/af/f58c89c18522585102299112814cfa71.jpg', alt: 'Афиша шоу «Пушистые корнивалы. Коты-малыши»' },
];
