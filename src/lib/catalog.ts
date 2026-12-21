import { PRODUCTIONS, type Production } from '../data/productions';
import { SCHEDULE, type ScheduleEvent } from '../data/schedule';
import { VENUES, VENUE_ORDER, type VenueId } from '../data/site';
import { formatDayMonth, MONTHS_GEN, parseISODate, pluralize, PLURAL_EVENTS } from './format';

export const PRODUCTION_BY_SLUG: Record<string, Production> = Object.fromEntries(
  PRODUCTIONS.map((p) => [p.slug, p]),
);

export const EVENTS_BY_PRODUCTION: Record<string, ScheduleEvent[]> = Object.fromEntries(
  PRODUCTIONS.map((p) => [p.slug, SCHEDULE.filter((e) => e.production === p.slug)]),
);

export const MONTH_KEYS: string[] = [...new Set(SCHEDULE.map((e) => e.date.slice(0, 7)))];

export function getProduction(slug: string | undefined): Production | undefined {
  return slug ? PRODUCTION_BY_SLUG[slug] : undefined;
}

export function getEventsForProduction(slug: string): ScheduleEvent[] {
  return EVENTS_BY_PRODUCTION[slug] ?? [];
}

export function getNextEvent(slug: string): ScheduleEvent | undefined {
  return getEventsForProduction(slug)[0];
}

export function productionsByNextDate(): Production[] {
  const first = new Map<string, string>();
  for (const p of PRODUCTIONS) {
    const ev = getNextEvent(p.slug);
    first.set(p.slug, ev ? `${ev.date} ${ev.time}` : '9999');
  }
  return [...PRODUCTIONS].sort((a, b) => (first.get(a.slug) ?? '').localeCompare(first.get(b.slug) ?? ''));
}

export function venueIdsForProduction(slug: string): VenueId[] {
  const ids = new Set<VenueId>();
  for (const ev of getEventsForProduction(slug)) ids.add(ev.venue);
  return VENUE_ORDER.filter((id) => ids.has(id));
}

export function productionVenueLabel(slug: string): string {
  const ids = venueIdsForProduction(slug);
  return ids.map((id) => `${VENUES[id].name}${VENUES[id].city === 'Москва' ? '' : `, ${VENUES[id].city}`}`).join(' · ');
}

/** Dates range of the whole schedule, e.g. «25 декабря — 28 февраля». */
export function scheduleRangeLabel(): string {
  if (SCHEDULE.length === 0) return '';
  const first = parseISODate(SCHEDULE[0].date);
  const last = parseISODate(SCHEDULE[SCHEDULE.length - 1].date);
  if (first.getFullYear() === last.getFullYear() && first.getMonth() === last.getMonth()) {
    return `${first.getDate()}–${last.getDate()} ${MONTHS_GEN[last.getMonth()]}`;
  }
  return `${formatDayMonth(SCHEDULE[0].date)} — ${formatDayMonth(SCHEDULE[SCHEDULE.length - 1].date)}`;
}

export function scheduleSummary(): string {
  return `${pluralize(SCHEDULE.length, PLURAL_EVENTS)} · ${scheduleRangeLabel()}`;
}

export function plainTextFromHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|li|h[1-6]|div)>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}
