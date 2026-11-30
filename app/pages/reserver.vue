<script setup lang="ts">
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-vue-next'
import { site } from '~/data/site'
import { availability, agendaEvents } from '~/data/agenda'

const { t, locale, locales } = useI18n()
const content = useContent()
const localePath = useLocalePath()
const intlLang = computed(() => locales.value.find(l => l.code === locale.value)?.language ?? 'fr-FR')

useSeoMeta({
  title: () => t('pages.booking.title'),
  description: () => t('pages.booking.description', { name: site.name })
})

const route = useRoute()
const initialType = computed(() => eventTypeForPrestation(route.query.prestation))

// Le libellé affiché suit la langue ; la valeur envoyée reste en français (e-mail reçu par le DJ).
const eventTypeOptions = computed(() =>
  content.value.eventTypes.map((label, i) => ({ label, value: eventTypeValues[i] ?? label }))
)

const dateKey = (d:Date) => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const today = dateKey(new Date())
const month = ref(new Date(new Date().getFullYear(),new Date().getMonth(),1))
const monthTitle = computed(()=>new Intl.DateTimeFormat(intlLang.value,{month:'long',year:'numeric'}).format(month.value))
const days = computed(()=>{
  const y=month.value.getFullYear(),m=month.value.getMonth()
  const offset=(new Date(y,m,1).getDay()+6)%7
  return [...Array.from({length:offset},()=>null),...Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>dateKey(new Date(y,m,i+1)))]
})
function dateStatus(date:string) {
  if(date<today)return 'past'
  if(agendaEvents.some(e=>date>=e.start.slice(0,10)&&date<=e.end.slice(0,10)))return 'unavailable'
  return availability[date] || 'unknown'
}
function changeMonth(delta:number){month.value=new Date(month.value.getFullYear(),month.value.getMonth()+delta,1)}
const canPrevious=computed(()=>dateKey(month.value).slice(0,7)>today.slice(0,7))
const dayLabel=(d:string)=>new Intl.DateTimeFormat(intlLang.value,{dateStyle:'full'}).format(new Date(d+'T12:00:00'))
const statusLabel=(d:string)=>t(`pages.booking.${dateStatus(d)}`)
// Lundi → dimanche dans la langue courante (2024-01-01 est un lundi)
const weekdays=computed(()=>Array.from({length:7},(_,i)=>new Intl.DateTimeFormat(intlLang.value,{weekday:'short'}).format(new Date(2024,0,1+i))))


const form = reactive({
  name: '',
  email: '',
  phone: '',
  eventType: initialType.value,
  date: typeof route.query.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(route.query.date) && !['past','unavailable','pending'].includes(dateStatus(route.query.date)) ? route.query.date : '',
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
  if (!form.date || ['past','unavailable','pending'].includes(dateStatus(form.date))) { status.value='error'; errorMessage.value=t('pages.booking.otherDate'); return }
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
      :title="t('pages.booking.title')"
      :intro="t('pages.contact.intro')"
    />

    <section class="section contact">
      <div class="contact__inner container">
        <aside class="contact__info">
          <div class="calendar">
            <span class="eyebrow">{{ content.zone }}</span>
            <h2 class="display title-md">{{ t('pages.booking.chooseDate') }}</h2>
            <div class="calendar__header"><button type="button" :aria-label="t('pages.booking.prevMonth')" :disabled="!canPrevious" @click="changeMonth(-1)"><ChevronLeft :size="20"/></button><strong aria-live="polite">{{ monthTitle }}</strong><button type="button" :aria-label="t('pages.booking.nextMonth')" @click="changeMonth(1)"><ChevronRight :size="20"/></button></div>
            <div class="calendar__grid">
              <span v-for="d in weekdays" :key="d" class="weekday">{{ d }}</span>
              <template v-for="(d,i) in days" :key="d || 'blank'+i">
                <span v-if="!d" aria-hidden="true"/>
                <button v-else type="button" :class="[dateStatus(d),{selected:form.date===d}]" :disabled="['past','unavailable','pending'].includes(dateStatus(d))" :aria-label="dayLabel(d)+' — '+statusLabel(d)" :aria-pressed="form.date===d" @click="form.date=d">{{ Number(d.slice(-2)) }}</button>
              </template>
            </div>
            <div class="calendar__legend"><span><i class="available"/>{{ t('pages.booking.available') }}</span><span><i class="unavailable"/>{{ t('pages.booking.unavailable') }}</span><span><i class="pending"/>{{ t('pages.booking.pending') }}</span><span><i class="unknown"/>{{ t('pages.booking.unknown') }}</span></div>
            <p class="calendar__note"><CalendarDays :size="17"/> {{ t('pages.booking.note') }}</p>
            <NuxtLink :to="localePath('/agenda')" class="calendar__back">{{ t('pages.booking.seeDates') }}</NuxtLink>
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
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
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
  background: #151515;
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

  .contact__info { order: 0; }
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

.contact { padding-block:clamp(40px,6vw,88px); }
.contact__inner { gap:clamp(24px,4vw,60px); align-items:start; }
.calendar{border:1px solid var(--line);background:#151515;padding:clamp(16px,3vw,32px);display:grid;gap:18px;min-width:0}
.calendar__header{display:flex;justify-content:space-between;align-items:center;gap:8px;text-transform:capitalize}
.calendar__header button{width:44px;height:44px;border:1px solid var(--line);background:none;display:grid;place-items:center;color:var(--gold)}
.calendar button:disabled{cursor:not-allowed;opacity:.45}
.calendar__grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.weekday{text-align:center;font-size:.7rem;color:var(--muted)}
.calendar__grid button{min-width:0;min-height:40px;aspect-ratio:1;border:1px solid var(--line);background:transparent;color:#fff;font-size:.85rem;padding:0}
.calendar__grid button.available,.calendar__legend i.available{background:#dbb87e;color:#000}
.calendar__grid button.unavailable,.calendar__legend i.unavailable{background:#393939;text-decoration:line-through}
.calendar__grid button.pending,.calendar__legend i.pending{border:1px dashed #dbb87e}
.calendar__grid button.unknown,.calendar__legend i.unknown{border:1px solid #888}
.calendar__grid button.selected{outline:2px solid #dbb87e;outline-offset:1px;background:#dbb87e;color:#000}
.calendar__legend{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:.75rem;color:var(--muted)}
.calendar__legend span{display:flex;align-items:center;gap:6px}
.calendar__legend i{display:block;width:14px;height:14px}
.calendar__note{display:flex;align-items:flex-start;gap:8px;font-size:.8rem;color:var(--muted);margin:0}
.calendar__note svg{flex-shrink:0;color:var(--gold)}
.calendar__back{color:var(--gold);font-size:.85rem}
.form__error{color:#f0b5a5}
@media(max-width:420px){.calendar{padding:12px}.calendar__grid button{min-height:36px}.calendar__grid{gap:3px}}
</style>
