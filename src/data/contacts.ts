export interface ContactLine {
  label: string;
  value: string;
  href?: string;
}

export const CONTACT_HOURS: ContactLine[] = [
  { label: 'Касса театра', value: 'Ежедневно с 11:00 до 19:00' },
  { label: 'Отдел бронирования билетов', value: 'Ежедневно с 11:00 до 18:00' },
];

export const CONTACT_TICKETS: ContactLine[] = [
  { label: 'Справки и заказ билетов', value: '+7 (499) 243-40-05', href: 'tel:+74992434005' },
  { label: 'Электронная почта стола заказа билетов', value: 'teatrkuklacheva@mail.ru', href: 'mailto:teatrkuklacheva@mail.ru' },
];

export const CONTACT_DEPARTMENTS: ContactLine[] = [
  { label: 'Касса театра', value: '+7 (499) 249-29-07', href: 'tel:+74992492907' },
  { label: 'Главный бухгалтер', value: '+7 (499) 146-32-67', href: 'tel:+74991463267' },
  { label: 'Отдел кадров', value: '+7 (499) 146-15-35', href: 'tel:+74991461535' },
  { label: 'Юридический отдел', value: '+7 (499) 146-38-29', href: 'tel:+74991463829' },
  { label: 'Электронная почта администрации и бухгалтерии', value: 'tkk-69@mail.ru', href: 'mailto:tkk-69@mail.ru' },
];

export const CONTACT_DIRECTIONS: { from: string; text: string }[] = [
  {
    from: 'м. Кутузовская',
    text: 'Последний вагон из центра, или станция Кутузовская МЦК — две остановки на любом транспорте (кроме автобусов-экспрессов) до остановки «Улица Дунаевского».',
  },
  {
    from: 'м. Киевская',
    text: 'Автобусы м7, м17, 240, 297, 116, 474, 157, 239, т34.',
  },
  {
    from: 'м. Студенческая',
    text: 'Можно дойти пешком.',
  },
];

export const CONTACT_ACCESSIBILITY =
  'Посещение наших спектаклей доступно для людей с ограниченными возможностями. Подробности по телефону +7 (499) 243-40-05.';

export const CONTACT_LEADERSHIP: { role: string; name: string }[] = [
  { role: 'Художественный руководитель театра', name: 'Народный артист РСФСР Юрий Дмитриевич Куклачёв' },
  { role: 'Первый заместитель художественного руководителя', name: 'Заслуженный артист РФ Дмитрий Юрьевич Куклачёв' },
  { role: 'Заместитель художественного руководителя по общим вопросам', name: 'Екатерина Юрьевна Куклачёва' },
  {
    role: 'Заместитель художественного руководителя по административно-хозяйственным вопросам',
    name: 'Ольга Дмитриевна Генис',
  },
];

export const CONTACT_RECEPTION =
  'Приём посетителей художественным руководителем осуществляется по средам с 12:00 до 18:00 по предварительному согласованию по телефону +7 (499) 146-15-35.';

export const CONTACT_FOUNDER =
  'Учредитель театра — город Москва. Функции и полномочия учредителя осуществляет Департамент культуры города Москвы.';

export const CONTACT_TOUR_ORGANIZERS = {
  role: 'Исполнительный директор выездных туров',
  name: 'Дмитрий Юрьевич',
  phone: '+7 (926) 222-23-23',
  phoneHref: 'tel:+79262222323',
  email: 'kuklachevs@yandex.ru',
  raiderLabel: 'Технический райдер',
  raiderHref: '/uploads/raider%20cats%20show.doc',
};
