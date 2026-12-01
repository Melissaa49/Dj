export interface AgendaEvent {
  id: string
  title: string
  start: string // ISO 8601 with offset, e.g. +02:00
  end: string
  visibility: 'public' | 'private'
  city: string
  venue?: string
  address?: string
  description?: string
  image?: string
  preview?: boolean
}
// Only publish confirmed, approved information. Private entries must not contain personal addresses.
export const agendaEvents: AgendaEvent[] = [
  { id: 'sainte-barbe-les-touches-2026', title: 'Sainte-Barbe', start: '2026-12-05T20:00:00+01:00', end: '2026-12-06T02:00:00+01:00', visibility: 'public', city: 'Les Touches (44), France', description: 'DJ set à l’occasion de la Sainte-Barbe. Les modalités d’accès et le lieu précis restent à confirmer.', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745', preview: true }
]
export const availability: Record<string, 'available' | 'unavailable' | 'pending'> = {}

export function eventsOnDate(date: string, events = agendaEvents) {
  return events.filter(e => date >= e.start.slice(0,10) &&
    (date === e.start.slice(0,10) || date < e.end.slice(0,10) ||
    (date === e.end.slice(0,10) && e.end.slice(11,16) >= '06:00')))
}
export function bookingStatus(date: string, today: string, events = agendaEvents, dates = availability) {
  if (date < today) return 'past'
  if (eventsOnDate(date, events).length) return 'booked'
  return dates[date] || 'unknown'
}
