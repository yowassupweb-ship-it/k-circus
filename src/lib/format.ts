export const MONTHS_GEN = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];

export const MONTHS_NOM = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

export const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

export const WEEKDAYS_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
export const WEEKDAYS_FULL = [
  'воскресенье',
  'понедельник',
  'вторник',
  'среда',
  'четверг',
  'пятница',
  'суббота',
];

/** Local-time date from an ISO day string (YYYY-MM-DD) — avoids UTC shifts. */
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatDayMonth(iso: string): string {
  const d = parseISODate(iso);
  return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
}

export function formatDateLong(iso: string): string {
  const d = parseISODate(iso);
  return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}, ${WEEKDAYS_FULL[d.getDay()]}`;
}

export function weekdayShort(iso: string): string {
  return WEEKDAYS_SHORT[parseISODate(iso).getDay()];
}

export function weekdayFull(iso: string): string {
  return WEEKDAYS_FULL[parseISODate(iso).getDay()];
}

export function monthKey(iso: string): string {
  return iso.slice(0, 7);
}

export function formatMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS_NOM[(m || 1) - 1]} ${y}`;
}

export function formatMonthShort(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS_NOM[(m || 1) - 1]} ${String(y).slice(2)}`;
}

export interface DateTileParts {
  day: string;
  monthShort: string;
  monthGen: string;
  weekdayShort: string;
}

export function dateTile(iso: string): DateTileParts {
  const d = parseISODate(iso);
  return {
    day: String(d.getDate()).padStart(2, '0'),
    monthShort: MONTHS_SHORT[d.getMonth()],
    monthGen: MONTHS_GEN[d.getMonth()],
    weekdayShort: WEEKDAYS_SHORT[d.getDay()],
  };
}

export function formatPrice(value: number): string {
  return `${Math.round(value).toLocaleString('ru-RU')} ₽`;
}

export function plural(n: number, forms: [one: string, few: string, many: string]): string {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (last > 1 && last < 5) return forms[1];
  if (last === 1) return forms[0];
  return forms[2];
}

export function pluralize(n: number, forms: [one: string, few: string, many: string]): string {
  return `${n} ${plural(n, forms)}`;
}

export const PLURAL_EVENTS: [string, string, string] = ['событие', 'события', 'событий'];
export const PLURAL_SHOWS: [string, string, string] = ['спектакль', 'спектакля', 'спектаклей'];
export const PLURAL_PHOTOS: [string, string, string] = ['фото', 'фото', 'фото'];
export const PLURAL_ITEMS: [string, string, string] = ['товар', 'товара', 'товаров'];
export const PLURAL_DOCS: [string, string, string] = ['документ', 'документа', 'документов'];
