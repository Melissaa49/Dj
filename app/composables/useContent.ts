import fr, { type SiteContent } from '~/data/content/fr'
import en from '~/data/content/en'
import it from '~/data/content/it'

const contents: Record<string, SiteContent> = { fr, en, it }

/** Contenus (prestations, FAQ, références…) dans la langue courante. */
export const useContent = () => {
  const { locale } = useI18n()
  return computed<SiteContent>(() => contents[locale.value] ?? fr)
}

/** Libellés FR des types d'événement : valeur envoyée dans l'e-mail de réservation. */
export const eventTypeValues = fr.eventTypes

/** Type d'événement présélectionné selon la prestation (?prestation=etablissement|professionnel|prive). */
export const eventTypeForPrestation = (prestation: unknown): string => {
  const index = { etablissement: 0, professionnel: 6, prive: 4 }[String(prestation)] ?? 0
  return eventTypeValues[index] ?? eventTypeValues[0]!
}
