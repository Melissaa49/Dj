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
}
// Only publish confirmed, approved information. Private entries must not contain personal addresses.
export const agendaEvents: AgendaEvent[] = []
export const availability: Record<string, 'available' | 'unavailable' | 'pending'> = {}
