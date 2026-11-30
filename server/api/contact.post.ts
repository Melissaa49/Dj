// Formulaire de réservation → e-mail via l'API Resend.
// Variables : NUXT_RESEND_API_KEY, NUXT_CONTACT_TO, NUXT_CONTACT_FROM (voir .env.example)

interface ContactBody {
  name?: string
  email?: string
  phone?: string
  eventType?: string
  date?: string
  place?: string
  guests?: string | number
  message?: string
  consent?: boolean
  website?: string
  locale?: string
}

// Messages d'erreur renvoyés au visiteur, dans sa langue.
const messages = {
  fr: {
    required: 'Merci de remplir les champs obligatoires (*).',
    email: 'Adresse e-mail invalide.',
    consent: 'Merci d’accepter l’utilisation de vos informations.',
    unavailable: 'Le formulaire est momentanément indisponible. Écrivez-moi directement par e-mail.',
    failed: 'L’envoi a échoué. Réessayez dans un instant ou écrivez-moi directement par e-mail.'
  },
  en: {
    required: 'Please fill in the required fields (*).',
    email: 'Invalid email address.',
    consent: 'Please agree to the use of your information.',
    unavailable: 'The form is temporarily unavailable. Please email me directly.',
    failed: 'Sending failed. Please try again in a moment or email me directly.'
  },
  it: {
    required: 'Compila i campi obbligatori (*).',
    email: 'Indirizzo e-mail non valido.',
    consent: 'Accetta l’utilizzo dei tuoi dati.',
    unavailable: 'Il modulo è momentaneamente non disponibile. Scrivimi direttamente via e-mail.',
    failed: 'Invio non riuscito. Riprova tra un istante o scrivimi direttamente via e-mail.'
  }
} as const

const languageNames = { fr: 'Français', en: 'Anglais', it: 'Italien' } as const
type Lang = keyof typeof messages

const escapeHtml = (value: unknown) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const clean = (value: unknown, max = 200) => String(value ?? '').trim().slice(0, max)

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event)

  // Anti-spam : le champ caché doit rester vide.
  if (body?.website) return { ok: true }

  const lang: Lang = body?.locale && body.locale in messages ? body.locale as Lang : 'fr'
  const msg = messages[lang]

  const data = {
    name: clean(body?.name, 120),
    email: clean(body?.email, 160),
    phone: clean(body?.phone, 40),
    eventType: clean(body?.eventType, 80),
    date: clean(body?.date, 20),
    place: clean(body?.place, 200),
    guests: clean(body?.guests, 10),
    message: clean(body?.message, 5000)
  }

  if (!data.name || !data.email || !data.date || !data.message) {
    throw createError({ statusCode: 400, message: msg.required })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw createError({ statusCode: 400, message: msg.email })
  }

  if (!body?.consent) {
    throw createError({ statusCode: 400, message: msg.consent })
  }

  const config = useRuntimeConfig(event)

  if (!config.resendApiKey || !config.contactTo || !config.contactFrom) {
    console.error('[contact] Variables NUXT_RESEND_API_KEY / NUXT_CONTACT_TO / NUXT_CONTACT_FROM manquantes')
    throw createError({
      statusCode: 503,
      message: msg.unavailable
    })
  }

  const dateFr = new Date(`${data.date}T12:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })

  const rows: [string, string][] = [
    ['Nom', data.name],
    ['E-mail', data.email],
    ['Téléphone', data.phone || '—'],
    ['Événement', data.eventType],
    ['Date', dateFr],
    ['Lieu', data.place || '—'],
    ['Invités', data.guests || '—'],
    ['Langue du visiteur', languageNames[lang]]
  ]

  const html = `
    <div style="font-family:Georgia,serif;background:#0d0b09;color:#efe4d6;padding:32px">
      <h1 style="font-weight:normal;font-style:italic;color:#e2c39f;margin:0 0 24px">Nouvelle demande de réservation</h1>
      <table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
        ${rows.map(([k, v]) => `<tr><td style="padding:6px 24px 6px 0;color:#b2a594">${k}</td><td style="padding:6px 0">${escapeHtml(v)}</td></tr>`).join('')}
      </table>
      <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;margin-top:24px;white-space:pre-line">${escapeHtml(data.message)}</p>
    </div>`

  try {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.resendApiKey}` },
      body: {
        from: config.contactFrom,
        to: [config.contactTo],
        reply_to: data.email,
        subject: `Réservation — ${data.eventType} le ${dateFr} (${data.name})`,
        html
      }
    })
  } catch (error) {
    console.error('[contact] Échec de l’envoi Resend', error)
    throw createError({
      statusCode: 502,
      message: msg.failed
    })
  }

  return { ok: true }
})
