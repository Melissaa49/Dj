<script setup lang="ts">
import { Disc3, Sun, Wine } from 'lucide-vue-next'
import { photos } from '~/data/site'

const content = useContent()
const localePath = useLocalePath()

const icons = { disc: Disc3, sun: Sun, wine: Wine } as const
</script>

<template>
  <section id="experience" class="experience section theme-brown" aria-labelledby="experience-title">
    <div class="container">
      <header class="experience__head">
        <span v-reveal class="eyebrow">{{ $t('experience.eyebrow') }}</span>
        <h2 id="experience-title" v-reveal="100" class="display title-lg">
          {{ $t('experience.title1') }}<br>{{ $t('experience.title2') }}
        </h2>
      </header>

      <div class="cards">
        <article
          v-for="(event, i) in content.events"
          :key="event.title"
          v-reveal="i * 120"
          class="card"
        >
          <div class="card__media">
            <UiPhoto
              :src="photos[event.photo]"
              :alt="content.photoAlts[event.photo]"
              sizes="(max-width: 760px) 90vw, 45vw"
              :widths="[480, 800, 1200]"
            />
          </div>
          <div class="card__body">
          <component :is="icons[event.icon]" class="card__icon" :size="26" :stroke-width="1" aria-hidden="true" />
          <span class="card__num">0{{ i + 1 }}</span>
          <h3 class="display card__title">{{ event.title }}</h3>
          <p class="card__heading">{{ event.heading }}</p>
          <p>{{ event.text }}</p>
          <NuxtLink :to="localePath({ path: '/reserver', query: { prestation: event.category }, hash: '#reservation' })" class="btn card__cta">{{ event.cta }}<UiArrowIcon /></NuxtLink>
          </div>
        </article>
      </div>

      <div class="process">
        <div class="process__intro">
          <span v-reveal class="eyebrow">{{ $t('experience.processEyebrow') }}</span>
          <h3 v-reveal="100" class="display title-md">{{ $t('experience.processTitle1') }}<br>{{ $t('experience.processTitle2') }}</h3>
        </div>
        <ol class="process__list">
          <li v-for="(step, i) in content.steps" :key="step.title" v-reveal="i * 100" class="process__step">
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
  gap: 20px;
  margin-bottom: clamp(48px, 6vw, 80px);
}

.cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(24px, 5vw, 64px);
}

.card {
  position: relative;
  padding: 0;
  background: var(--bg-2);
  display: grid;
  grid-template-columns: minmax(0, .85fr) minmax(0, 1fr);
  gap: 0;
  transition: background 0.6s var(--ease);
}

.card:hover {
  background: var(--surface);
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
  font-size: clamp(1.25rem, 2vw, 1.65rem);
  margin-top: 12px;
}

.card p {
  margin: 0;
  color: var(--muted);
  font-size: 0.96rem;
}

.process {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr);
  gap: clamp(40px, 6vw, 96px);
  margin-top: clamp(80px, 10vw, 130px);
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
  padding: 28px 0;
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
  margin: 0;
  color: var(--muted);
}

@media (max-width: 900px) {
  .cards, .card {
    grid-template-columns: 1fr;
  }
  .card:nth-child(even) .card__media { order: 0; }
  .card__media { min-height: 0; aspect-ratio: 4 / 3; }

  .process {
    grid-template-columns: 1fr;
  }

  .process__intro {
    position: static;
  }
}

.card__body { display:flex; flex-direction:column; align-items:flex-start; gap:16px; padding:clamp(24px,4vw,52px); min-width:0; }
.card:nth-child(even) .card__media { order:1; }
.card__num { display:none; }
.card__body .card__heading { font-family:var(--font-display); font-weight:500; color:var(--cream); font-size:1.1rem; line-height:1.5; }
.card__cta { margin-top:8px; max-width:100%; text-align:center; white-space:normal; letter-spacing:.06em; padding-inline:18px; }
@media(max-width:900px){.card:nth-child(even) .card__media{order:0}}
</style>
