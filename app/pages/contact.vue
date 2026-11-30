<script setup lang="ts">
import { Instagram, Mail, MapPin, Phone } from 'lucide-vue-next'
import { eventTypes, site } from '~/data/site'

useSeoMeta({
  title: 'Contact & réservation',
  description: `Réservez ${site.name} pour votre club, votre soirée ou votre événement privé : indiquez votre date, votre lieu et vos envies, je vous réponds rapidement.`
})

const route = useRoute()
const initialType = computed(() => {
  switch (route.query.prestation) {
    case 'etablissement': return 'Club / discothèque'
    case 'professionnel': return "Événement d'entreprise"
    case 'prive': return 'Soirée privée'
    default: return eventTypes[0]
  }
})

const today = new Date().toISOString().slice(0, 10)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  eventType: initialType.value,
  date: '',
  place: '',
  guests: '',
  message: '',
  consent: false,
  website: '' // anti-spam (champ caché)
})

watch(initialType, value => { if (value) form.eventType = value })

const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
const errorMessage = ref('')

const submit = async () => {
  if (status.value === 'sending') return
  status.value = 'sending'
  errorMessage.value = ''
  try {
    await $fetch('/api/contact', { method: 'POST', body: { ...form } })
    status.value = 'sent'
  } catch (err: unknown) {
    const e = err as { data?: { statusMessage?: string, message?: string } }
    errorMessage.value = e.data?.message || e.data?.statusMessage ||'Une erreur est survenue. Réessayez ou contactez-moi sur Instagram.'
    status.value = 'error'
  }
}
</script>

<template>
  <div>
    <UiPageHero
      eyebrow="Disponibilités & réservations"
      title="Parlons de votre soirée"
      intro="Votre date, votre lieu, vos envies : dites-m'en un peu plus et je reviens vers vous rapidement avec mes disponibilités et une proposition sur mesure."
    />

    <section class="section contact theme-light">
      <div class="contact__inner container">
        <aside class="contact__info">
          <div class="contact__block">
            <span class="eyebrow">Me joindre</span>
            <a v-if="site.email && site.email !== 'contact@djnino.fr'" :href="`mailto:${site.email}`" class="contact__line"><Mail :size="18" :stroke-width="1" aria-hidden="true" />{{ site.email }}</a>
            <a v-if="site.phoneHref && site.phoneHref !== '+33600000000'" :href="`tel:${site.phoneHref}`" class="contact__line"><Phone :size="18" :stroke-width="1" aria-hidden="true" />{{ site.phone }}</a>
            <span class="contact__line"><MapPin :size="18" :stroke-width="1" aria-hidden="true" />{{ site.zone }}</span>
            <a :href="site.instagram" target="_blank" rel="noopener" class="contact__line"><Instagram :size="18" :stroke-width="1" aria-hidden="true" />Instagram</a>
          </div>

          <div class="contact__block contact__quote">
            <p class="display">« Chaque soirée est unique. La musique aussi. »</p>
            <span class="signature">{{ site.signature }}</span>
          </div>
        </aside>

        <div id="reservation" class="contact__form-wrap">
          <div v-if="status === 'sent'" class="contact__success" role="status">
            <span class="eyebrow">Demande envoyée</span>
            <h2 class="display title-md">Merci, votre message est bien arrivé.</h2>
            <p class="lead">Je reviens vers vous très vite avec mes disponibilités pour votre date.</p>
            <NuxtLink to="/" class="btn">Retour à l'accueil<UiArrowIcon /></NuxtLink>
          </div>

          <form v-else class="form" @submit.prevent="submit">
            <div class="form__intro"><span class="eyebrow">Votre événement</span><h2 class="display title-md">Imaginons votre soirée.</h2><p>Les champs marqués d’un astérisque sont obligatoires.</p></div>
            <div class="form__grid">
              <div class="field">
                <label for="name">Nom & prénom *</label>
                <input id="name" v-model.trim="form.name" type="text" autocomplete="name" required>
              </div>
              <div class="field">
                <label for="email">E-mail *</label>
                <input id="email" v-model.trim="form.email" type="email" autocomplete="email" required>
              </div>
              <div class="field">
                <label for="phone">Téléphone</label>
                <input id="phone" v-model.trim="form.phone" type="tel" autocomplete="tel">
              </div>
              <div class="field">
                <label for="eventType">Type d'événement *</label>
                <select id="eventType" v-model="form.eventType" required>
                  <option v-for="type in eventTypes" :key="type" :value="type">{{ type }}</option>
                </select>
              </div>
              <div class="field">
                <label for="date">Date de l'événement *</label>
                <input id="date" v-model="form.date" type="date" :min="today" required>
              </div>
              <div class="field">
                <label for="guests">Nombre d'invités</label>
                <input id="guests" v-model="form.guests" type="number" min="1" inputmode="numeric" placeholder="Ex. 120">
              </div>
              <div class="field field--full">
                <label for="place">Lieu de réception</label>
                <input id="place" v-model.trim="form.place" type="text" placeholder="Club, ville, lieu privé…">
              </div>
              <div class="field field--full">
                <label for="message">Vos envies *</label>
                <textarea id="message" v-model.trim="form.message" required placeholder="Ambiance souhaitée, styles musicaux, moments clés…" />
              </div>
            </div>

            <div class="form__hp" aria-hidden="true">
              <label for="website">Ne pas remplir</label>
              <input id="website" v-model="form.website" type="text" tabindex="-1" autocomplete="off">
            </div>

            <label class="form__consent">
              <input v-model="form.consent" type="checkbox" required>
              <span>
                J'accepte que mes informations soient utilisées pour répondre à ma demande.
                <NuxtLink to="/politique-confidentialite">En savoir plus</NuxtLink>
              </span>
            </label>

            <p v-if="status === 'error'" class="form__error" role="alert">{{ errorMessage }}</p>

            <button type="submit" class="btn btn--solid form__submit" :disabled="status === 'sending'">
              {{ status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande' }}
              <UiArrowIcon />
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact__inner {
  display: grid;
  grid-template-columns: minmax(240px, 0.7fr) minmax(0, 1.5fr);
  gap: clamp(48px, 7vw, 110px);
}

.contact__info {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.contact__block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.contact__block .eyebrow {
  margin-bottom: 6px;
}

.contact__line {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  color: var(--text);
  transition: color 0.3s;
  word-break: break-word;
}

.contact__line svg {
  color: var(--gold);
  flex-shrink: 0;
}

a.contact__line:hover {
  color: var(--gold-light);
}

.contact__quote {
  padding-top: 40px;
  border-top: 1px solid var(--line-soft);
}

.contact__quote .display {
  font-size: 1.35rem;
  line-height: 1.25;
}

.contact__form-wrap {
  min-width: 0;
  padding: clamp(20px, 4vw, 48px);
  background: var(--ivory);
  border: 1px solid var(--line-soft);
}
.form__intro { display: grid; gap: 12px; }
.form__intro p { margin: 0; color: var(--muted); font-size: .9rem; }
.form__error { color: #963b2c; }
.form {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.form__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px 40px;
}

.field--full {
  grid-column: 1 / -1;
}

.form__hp {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.form__consent {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  font-size: 0.88rem;
  color: var(--muted);
  cursor: pointer;
}

.form__consent input {
  margin-top: 4px;
  width: 16px;
  height: 16px;
  accent-color: var(--gold);
  flex-shrink: 0;
}

.form__consent a {
  color: var(--gold);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.form__error {
  margin: 0;
  color: #963b2c;
  font-size: 0.92rem;
}

.form__submit {
  align-self: flex-start;
}

.form__submit:disabled {
  opacity: 0.6;
  cursor: wait;
}

.contact__success {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
  padding: clamp(32px, 5vw, 56px);
  border: 1px solid var(--line);
}

.contact__success .lead {
  margin: 0;
}

@media (max-width: 900px) {
  .contact__inner {
    grid-template-columns: 1fr;
  }

  .contact__info {
    order: 2;
  }
}

@media (max-width: 560px) {
  .contact__form-wrap { padding: 24px 18px; }
  .form__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
  .field { min-width: 0; }
  .field input, .field select, .field textarea { min-width: 0; min-height: 44px; }
  .form__submit { padding-inline: 14px; letter-spacing: .15em; }
  .contact__info { gap: 32px; }

  .form__submit {
    align-self: stretch;
  }
}
</style>
