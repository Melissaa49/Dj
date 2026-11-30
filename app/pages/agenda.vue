<script setup lang="ts">
import { CalendarDays, ChevronRight, X, MapPin, Clock, Navigation, Share2, Headphones } from 'lucide-vue-next'
import { agendaEvents, type AgendaEvent } from '~/data/agenda'
const { t, locale, locales } = useI18n()
const localePath = useLocalePath()
const intlLang = computed(() => locales.value.find(l => l.code === locale.value)?.language ?? 'fr-FR')
useSeoMeta({ title: () => t('pages.agenda.title'), description: () => t('pages.agenda.description') })
const route = useRoute()
const upcoming = computed(() => agendaEvents.filter(e => Date.parse(e.end) >= Date.now()).sort((a,b) => Date.parse(a.start)-Date.parse(b.start)))
const selected = ref<AgendaEvent | null>(null)
const panel = ref<HTMLElement | null>(null)
const lastButton = ref<HTMLElement | null>(null)
const notice = ref('')
const safeDate = (date: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(intlLang.value, { timeZone:'Europe/Paris', ...options }).format(new Date(date))
const compact = (date:string) => new Date(date).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/, 'Z')
const location = (e:AgendaEvent) => [e.venue,e.address,e.city].filter(Boolean).join(', ')
const maps = (e:AgendaEvent) => 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(location(e))
const waze = (e:AgendaEvent) => 'https://www.waze.com/ul?q='+encodeURIComponent(location(e))+'&navigate=yes'
const apple = (e:AgendaEvent) => 'https://maps.apple.com/?daddr='+encodeURIComponent(location(e))
const googleCalendar = (e:AgendaEvent) => 'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:e.title,dates:compact(e.start)+'/'+compact(e.end),location:location(e),details:e.description||t('pages.agenda.defaultDescription')}).toString()
const escapeIcs = (s:string) => s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;')
function downloadCalendar(e:AgendaEvent) {
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NINO ARANGIO//Agenda//FR','BEGIN:VEVENT','UID:'+escapeIcs(e.id)+'@nino-arangio','DTSTAMP:'+compact(new Date().toISOString()),'DTSTART:'+compact(e.start),'DTEND:'+compact(e.end),'SUMMARY:'+escapeIcs(e.title),'LOCATION:'+escapeIcs(location(e)),'DESCRIPTION:'+escapeIcs(e.description||t('pages.agenda.defaultDescription')),'END:VEVENT','END:VCALENDAR']
  const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}))
  const a=document.createElement('a'); a.href=url; a.download='nino-arangio.ics'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000)
}
async function openEvent(e:AgendaEvent,event?:Event) {
  lastButton.value=event?.currentTarget as HTMLElement || null
  selected.value=e; notice.value=''
  await nextTick(); panel.value?.focus()
  if(window.matchMedia('(max-width: 900px)').matches) panel.value?.scrollIntoView({block:'start'})
}
async function closeEvent() { selected.value=null; notice.value=''; await nextTick(); lastButton.value?.focus() }
async function share(e:AgendaEvent) {
  const url=new URL(window.location.href); url.searchParams.set('event',e.id)
  const text=[e.title,safeDate(e.start,{dateStyle:'full',timeStyle:'short'}),location(e)].join(' — ')
  try { if(navigator.share) await navigator.share({title:e.title,text,url:url.href}); else { await navigator.clipboard.writeText(text+'\n'+url.href); notice.value=t('pages.agenda.copied') } } catch(err) { if((err as Error).name!=='AbortError') notice.value=t('pages.agenda.shareUnavailable') }
}
onMounted(()=>{const e=upcoming.value.find(e=>e.id===route.query.event && e.visibility==='public'); if(e) void openEvent(e)})
</script>
<template>
  <div>
    <UiPageHero :eyebrow="t('pages.agenda.eyebrow')" :title="t('pages.agenda.title')" :intro="t('pages.agenda.intro')" />
    <section class="section agenda">
      <div class="container agenda__grid">
        <div>
          <span class="eyebrow">{{ t('pages.agenda.liveDates') }}</span>
          <h2 class="display title-lg">{{ t('pages.agenda.upcoming') }}</h2>
          <div v-if="!upcoming.length" class="empty"><CalendarDays :size="25" aria-hidden="true"/><p>{{ t('pages.agenda.empty') }}</p></div>
          <div v-else class="dates">
            <button v-for="e in upcoming" :key="e.id" type="button" class="date" :aria-pressed="selected?.id===e.id" @click="openEvent(e,$event)">
              <span class="date__day"><strong>{{ safeDate(e.start,{day:'numeric'}) }}</strong><span>{{ safeDate(e.start,{month:'short',year:'numeric'}) }}</span></span>
              <span class="date__text"><strong>{{ e.visibility==='private'?t('pages.agenda.privateEvent'):e.title }}</strong><small>{{ e.city }} · {{ e.visibility==='public'?t('pages.agenda.public'):t('pages.agenda.private') }}</small></span><ChevronRight :size="20" aria-hidden="true"/>
            </button>
          </div>
        </div>
        <div ref="panel" tabindex="-1" class="agenda__panel" @keydown.esc="closeEvent">
          <template v-if="selected">
            <button class="close" type="button" :aria-label="t('pages.agenda.closeDetails')" @click="closeEvent"><X :size="20"/></button>
            <span class="eyebrow">{{ selected.visibility==='public'?t('pages.agenda.publicEvent'):t('pages.agenda.privateEvent') }}</span>
            <h2 class="display title-md">{{ selected.visibility==='private'?t('pages.agenda.privateEvent'):selected.title }}</h2>
            <p class="info"><CalendarDays :size="18"/> {{ safeDate(selected.start,{dateStyle:'full'}) }}</p>
            <template v-if="selected.visibility==='public'">
              <p class="info"><Clock :size="18"/> {{ safeDate(selected.start,{timeStyle:'short'}) }} – {{ safeDate(selected.end,{timeStyle:'short'}) }}</p>
              <p class="info"><MapPin :size="18"/> {{ location(selected) }}</p>
              <p v-if="selected.description">{{ selected.description }}</p>
              <h3><Navigation :size="18"/> {{ t('pages.agenda.getThere') }}</h3>
              <div class="actions"><a :href="maps(selected)" target="_blank" rel="noopener noreferrer">Google Maps</a><a :href="apple(selected)" target="_blank" rel="noopener noreferrer">{{ t('pages.agenda.applePlans') }}</a><a :href="waze(selected)" target="_blank" rel="noopener noreferrer">Waze</a></div>
              <h3><CalendarDays :size="18"/> {{ t('pages.agenda.addToCalendar') }}</h3>
              <div class="actions"><a :href="googleCalendar(selected)" target="_blank" rel="noopener noreferrer">Google Calendar</a><button type="button" @click="downloadCalendar(selected)">Apple Calendar (.ics)</button></div>
              <button type="button" class="btn share" @click="share(selected)"><Share2 :size="18"/> {{ t('pages.agenda.share') }}</button>
              <p role="status">{{ notice }}</p>
            </template>
            <p v-else>{{ t('pages.agenda.privateText') }}</p>
          </template>
          <template v-else>
            <Headphones :size="32" :stroke-width="1.3" class="accent" aria-hidden="true"/>
            <span class="eyebrow">{{ t('pages.agenda.zone') }}</span>
            <h2 class="display title-lg">{{ t('pages.agenda.bookTitle') }}</h2>
            <p class="lead">{{ t('pages.agenda.bookLead') }}</p>
            <NuxtLink :to="localePath('/reserver')" class="btn booking">{{ t('pages.agenda.bookCta') }}<UiArrowIcon/></NuxtLink>
            <small>{{ t('pages.agenda.bookNote') }}</small>
          </template>
        </div>
      </div>
    </section>
  </div>
</template>
<style scoped>
.agenda{padding-block:clamp(40px,6vw,88px)}.agenda__grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);gap:clamp(28px,6vw,84px);align-items:start}.agenda h2{margin:12px 0 22px}.empty{display:flex;gap:16px;align-items:flex-start;padding:28px 0;border-block:1px solid var(--line);color:var(--muted)}.empty svg,.accent,.info svg,h3 svg{color:var(--gold);flex-shrink:0}.empty p{margin:0}.date{width:100%;display:grid;grid-template-columns:90px minmax(0,1fr) 20px;gap:18px;align-items:center;text-align:left;background:none;border:0;border-bottom:1px solid var(--line);padding:22px 0}.date:first-child{border-top:1px solid var(--line)}.date[aria-pressed=true]{color:var(--gold)}.date__day{display:grid;line-height:1.15}.date__day strong{font-size:2rem;font-weight:400}.date__day span,.date__text small{font-size:.8rem;color:var(--muted)}.date__text{display:grid;gap:5px}.date__text strong{font-family:var(--font-display);font-weight:500}.agenda__panel{position:relative;min-width:0;display:grid;gap:16px;background:#151515;border:1px solid var(--line);padding:clamp(22px,4vw,48px);scroll-margin-top:100px}.agenda__panel h2,.agenda__panel p{margin:0}.agenda__panel small{color:var(--muted)}.booking{background:#dbb87e;color:#000;letter-spacing:.08em;white-space:normal;text-align:center}.close{position:absolute;right:12px;top:12px;width:44px;height:44px;display:grid;place-items:center;background:none;border:0;color:var(--gold)}.info,h3{display:flex;gap:12px;align-items:center;overflow-wrap:anywhere}.info{padding-bottom:12px;border-bottom:1px solid var(--line-soft)}h3{font-size:1rem;font-weight:500;margin:8px 0 0}.actions{display:flex;flex-wrap:wrap;gap:8px}.actions a,.actions button{min-height:44px;display:inline-flex;align-items:center;background:none;border:1px solid var(--line);padding:8px 12px;color:var(--cream);font-size:.85rem}.share{letter-spacing:.08em}.actions a:hover,.actions button:hover{border-color:var(--gold)}@media(max-width:900px){.agenda__grid{grid-template-columns:1fr}}@media(max-width:420px){.date{grid-template-columns:65px minmax(0,1fr) 18px;gap:10px}.agenda__panel{padding:20px}.booking{padding-inline:12px}}
</style>
