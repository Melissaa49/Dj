<script setup lang="ts">
import { Instagram, Mail, MapPin, Phone } from 'lucide-vue-next'
import { site } from '~/data/site'

const { t, locale } = useI18n()
const content = useContent()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('pages.contact.title'),
  description: () => t('pages.contact.description', { name: site.name })
})

const today = new Date().toISOString().slice(0, 10)

// Bouton d'une prestation → type d'événement présélectionné (?prestation=…)
const route = useRoute()
const initialType = computed(() => eventTypeForPrestation(route.query.prestation))

// Le libellé affiché suit la langue ; la valeur envoyée reste en français (e-mail reçu par le DJ).
const eventTypeOptions = computed(() =>
  content.value.eventTypes.map((label, i) => ({ label, value: eventTypeValues[i] ?? label }))
)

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
    await $fetch('/api/contact', { method: 'POST', body: { ...form, locale: locale.value } })
    status.value = 'sent'
  } catch (err: unknown) {
    const e = err as { data?: { statusMessage?: string, message?: string } }
    errorMessage.value = e.data?.message || e.data?.statusMessage || t('pages.contact.errorDefault')
    status.value = 'error'
  }
}
</script>

<template>
  <div>
    <UiPageHero
      :eyebrow="t('pages.contact.eyebrow')"
      :title="t('pages.contact.heroTitle')"
      :intro="t('pages.contact.intro')"
    />

    <section class="section contact theme-light">
      <div class="contact__inner container">
        <aside class="contact__info">
          <div class="contact__block">
            <span class="eyebrow">{{ t('pages.contact.reach') }}</span>
            <a v-if="site.email && site.email !== 'contact@djnino.fr'" :href="`mailto:${site.email}`" class="contact__line"><Mail :size="18" :stroke-width="1" aria-hidden="true" />{{ site.email }}</a>
            <a v-if="site.phoneHref && site.phoneHref !== '+33600000000'" :href="`tel:${site.phoneHref}`" class="contact__line"><Phone :size="18" :stroke-width="1" aria-hidden="true" />{{ site.phone }}</a>
            <span class="contact__line"><MapPin :size="18" :stroke-width="1" aria-hidden="true" />{{ content.zone }}</span>
            <a :href="site.instagram" target="_blank" rel="noopener" class="contact__line"><Instagram :size="18" :stroke-width="1" aria-hidden="true" />Instagram</a>
          </div>

          <div class="contact__block contact__quote">
            <p class="display">{{ t('pages.contact.quote') }}</p>
            <span class="signature">{{ site.signature }}</span>
          </div>
        </aside>

        <div id="reservation" class="contact__form-wrap">
          <div v-if="status === 'sent'" class="contact__success" role="status">
            <span class="eyebrow">{{ t('pages.contact.successEyebrow') }}</span>
            <h2 class="display title-md">{{ t('pages.contact.successTitle') }}</h2>
            <p class="lead">{{ t('pages.contact.successText') }}</p>
            <NuxtLink :to="localePath('/')" class="btn">{{ t('pages.contact.backHome') }}<UiArrowIcon /></NuxtLink>
          </div>

          <form v-else class="form" @submit.prevent="submit">
            <div class="form__intro"><span class="eyebrow">{{ t('pages.contact.formEyebrow') }}</span><h2 class="display title-md">{{ t('pages.contact.formTitle') }}</h2><p>{{ t('pages.contact.required') }}</p></div>
            <div class="form__grid">
              <div class="field">
                <label for="name">{{ t('pages.contact.name') }}</label>
                <input id="name" v-model.trim="form.name" type="text" autocomplete="name" required>
              </div>
              <div class="field">
                <label for="email">{{ t('pages.contact.email') }}</label>
                <input id="email" v-model.trim="form.email" type="email" autocomplete="email" required>
              </div>
              <div class="field">
                <label for="phone">{{ t('pages.contact.phone') }}</label>
                <input id="phone" v-model.trim="form.phone" type="tel" autocomplete="tel">
              </div>
              <div class="field">
                <label for="eventType">{{ t('pages.contact.eventType') }}</label>
                <select id="eventType" v-model="form.eventType" required>
                  <option v-for="type in eventTypeOptions" :key="type.value" :value="type.value">{{ type.label }}</option>
                </select>
              </div>
              <div class="field">
                <label for="date">{{ t('pages.contact.date') }}</label>
                <input id="date" v-model="form.date" type="date" :min="today" required>
              </div>
              <div class="field">
                <label for="guests">{{ t('pages.contact.guests') }}</label>
                <input id="guests" v-model="form.guests" type="number" min="1" inputmode="numeric" :placeholder="t('pages.contact.guestsPlaceholder')">
              </div>
              <div class="field field--full">
                <label for="place">{{ t('pages.contact.place') }}</label>
                <input id="place" v-model.trim="form.place" type="text" :placeholder="t('pages.contact.placePlaceholder')">
              </div>
              <div class="field field--full">
                <label for="message">{{ t('pages.contact.message') }}</label>
                <textarea id="message" v-model.trim="form.message" required :placeholder="t('pages.contact.messagePlaceholder')" />
              </div>
            </div>

            <div class="form__hp" aria-hidden="true">
              <label for="website">{{ t('pages.contact.honeypot') }}</label>
              <input id="website" v-model="form.website" type="text" tabindex="-1" autocomplete="off">
            </div>

            <label class="form__consent">
              <input v-model="form.consent" type="checkbox" required>
              <span>
                {{ t('pages.contact.consent') }}
                <NuxtLink :to="localePath('/politique-confidentialite')">{{ t('pages.contact.learnMore') }}</NuxtLink>
              </span>
            </label>

            <p v-if="status === 'error'" class="form__error" role="alert">{{ errorMessage }}</p>

            <button type="submit" class="btn btn--solid form__submit" :disabled="status === 'sending'">
              {{ status === 'sending' ? t('pages.contact.sending') : t('pages.contact.submit') }}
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
