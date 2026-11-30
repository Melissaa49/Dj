<script setup lang="ts">
import { Disc3, Sun, Wine, ChevronDown } from 'lucide-vue-next'
import { events, photos, steps } from '~/data/site'

withDefaults(defineProps<{ showProcess?: boolean }>(), { showProcess: true })
const icons = { disc: Disc3, sun: Sun, wine: Wine } as const
const expanded = ref<Record<string, boolean>>({})
</script>

<template>
  <section id="experience" class="experience section theme-brown" aria-labelledby="experience-title">
    <div class="container">
      <header class="experience__head">
        <span v-reveal class="eyebrow">Prestations</span>
        <h2 id="experience-title" v-reveal="100" class="display title-lg">
          Chaque soirée<br>mérite sa propre bande-son
        </h2>
      </header>

      <div class="cards">
        <article
          v-for="(event, i) in events"
          :key="event.title"
          v-reveal="i * 120"
          class="card"
        >
          <div class="card__media">
            <UiPhoto
              :src="photos[event.photo as keyof typeof photos].src"
              :alt="photos[event.photo as keyof typeof photos].alt"
              sizes="(max-width: 760px) 90vw, (max-width: 1023px) 45vw, 30vw"
              :widths="[480, 800, 1200]"
            />
          </div>
          <div class="card__body">
          <component :is="icons[event.icon as keyof typeof icons]" class="card__icon" :size="26" :stroke-width="1" aria-hidden="true" />
          <span class="card__num">0{{ i + 1 }}</span>
          <h3 class="display card__title">{{ event.title }}</h3>
          <p class="card__heading">{{ event.heading }}</p>
          <div class="card__description">
            <p :id="'service-description-' + event.category" :class="{ 'card__excerpt': !expanded[event.category] }">{{ event.text }}</p>
            <button type="button" class="card__expand" :aria-expanded="!!expanded[event.category]" :aria-controls="'service-description-' + event.category" @click="expanded[event.category] = !expanded[event.category]">
              {{ expanded[event.category] ? 'Lire moins' : 'Lire la suite' }}
              <ChevronDown :size="16" :class="{ 'is-expanded': expanded[event.category] }" aria-hidden="true" />
            </button>
          </div>
          <NuxtLink :to="{ path: '/reserver', query: { prestation: event.category }, hash: '#reservation' }" class="btn card__cta">{{ event.cta }}<UiArrowIcon /></NuxtLink>
          </div>
        </article>
      </div>

      <div v-if="showProcess" class="process">
        <div class="process__intro">
          <span v-reveal class="eyebrow">Votre expérience</span>
          <h3 v-reveal="100" class="display title-md">De notre premier échange<br>au dernier morceau</h3>
        </div>
        <ol class="process__list">
          <li v-for="(step, i) in steps" :key="step.title" v-reveal="i * 100" class="process__step">
            <span class="process__index">{{ String(i + 1).padStart(2, '0') }}</span>
            <div>
              <h4>{{ step.title }}</h4>
              <p>{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  border-block: 1px solid var(--line-soft);
}

.experience__head {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: clamp(22px, 3vw, 38px);
}

.cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(18px, 3vw, 32px);
}

.card {
  position: relative;
  padding: 0;
  background: #191714;
  border: 1px solid rgba(219, 184, 126, 0.6);
  display: grid;
  grid-template-columns: minmax(0, .85fr) minmax(0, 1fr);
  gap: 0;
  transition: background 0.6s var(--ease);
}

.card:hover {
  background: #242019;
}

.card__media {
  margin: 0;
  min-height: 280px;
  overflow: hidden;
}

.card__media :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: var(--photo-filter);
  transform: scale(1.02);
  transition: transform 1.2s var(--ease), filter 1.2s var(--ease);
}

.card:hover .card__media :deep(img) {
  transform: scale(1.07);
  filter: var(--photo-filter-hover);
}

.card__icon {
  color: var(--gold);
}

.card__num {
  position: absolute;
  top: calc(min(100%, 0px) + 18px);
  right: 22px;
  z-index: 1;
  color: var(--ivory);
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.1rem;
  color: rgba(201, 162, 122, 0.55);
}

.card__title {
  font-size: 1.15rem;
  line-height: 1.35;
  margin-top: 12px;
}

.card p {
  margin: 0;
  color: var(--muted);
  font-size: 1.05rem;
  line-height: 1.65;
}

.process {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr);
  gap: clamp(24px, 4vw, 48px);
  margin-top: clamp(36px, 5vw, 64px);
}

.process__intro {
  display: flex;
  flex-direction: column;
  gap: 18px;
  align-self: start;
  position: sticky;
  top: 120px;
}

.process__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.process__step {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 20px;
  padding: 18px 0;
  border-top: 1px solid var(--line-soft);
}

.process__step:last-child {
  border-bottom: 1px solid var(--line-soft);
}

.process__index {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.6rem;
  color: var(--gold);
  line-height: 1.2;
}

.process__step h4 {
  margin: 0 0 6px;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cream);
}

.process__step p {
  font-size: 1.08rem;
  margin: 0;
  color: var(--muted);
}

@media (max-width: 900px) {
  .cards, .card {
    grid-template-columns: 1fr;
  }
  .card:nth-child(even) .card__media { order: 0; }
  .card__media { min-height: 0; aspect-ratio: 16 / 9; }

  .process {
    grid-template-columns: 1fr;
  }

  .process__intro {
    position: static;
  }
}

.card__body { display:flex; flex-direction:column; align-items:flex-start; gap:10px; padding:clamp(18px,3vw,32px); min-width:0; }
.card:nth-child(even) .card__media { order:1; }
.card__num { display:none; }
.card__body .card__heading { font-family:var(--font-display); font-weight:500; color:var(--cream); font-size:1.05rem; line-height:1.5; }
.card__cta { margin-top:8px; max-width:100%; text-align:center; white-space:normal; letter-spacing:.06em; padding-inline:18px; }
@media(max-width:900px){.card:nth-child(even) .card__media{order:0}}

@media (min-width: 761px) {
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; align-items: stretch; }
  .card { grid-template-columns: minmax(0,1fr); grid-template-rows: auto 1fr; }
  .card:nth-child(even) .card__media { order: 0; }
  .card__media { min-height: 0; aspect-ratio: 16 / 10; }
  .card__body { padding: clamp(18px, 2vw, 26px); }
  .card__cta { margin-top: auto; }
}
@media (min-width: 1024px) {
  .cards { grid-template-columns: repeat(3, minmax(0,1fr)); gap: clamp(18px,2vw,28px); }
}

.card__cta {
  align-self: stretch;
  width: 100%;
  min-width: 0;
  white-space: nowrap;
  font-size: .65rem;
  letter-spacing: .015em;
  gap: 7px;
  padding-inline: 8px;
  min-height: 44px;
  text-transform: none;
}
.card__cta :deep(svg) { width: 16px; flex: 0 0 16px; }
@media (min-width: 761px) {
  .card { grid-template-rows: subgrid; }
  .card__body { display: grid; grid-template-rows: subgrid; grid-row: span 5; }
  .cards { grid-auto-rows: auto; }
  .card { grid-row: span 6; }
  .card__cta { margin-top: 8px; align-self: end; }
}
@media (min-width:1024px) and (max-width:1150px) {
  .card__body { padding-inline: 14px; }
  .card__cta { font-size: .62rem; gap: 5px; }
}
@media (max-width:360px) {
  .card__body { padding-inline: 14px; }
  .card__cta { font-size: .62rem; gap: 5px; }
}

.card__description { min-width:0; align-self:start; }
.card__excerpt { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:3; overflow:hidden; }
.card__expand { display:inline-flex; align-items:center; gap:7px; color:#dbb87e; background:none; border:0; padding:4px 0; min-height:44px; font-family:var(--font-ui); font-size:.75rem; font-weight:500; text-align:left; }
.card__expand svg { transition:transform .2s ease; }
.card__expand svg.is-expanded { transform:rotate(180deg); }
@media(prefers-reduced-motion:reduce){.card__expand svg{transition:none}}
</style>
