<script setup lang="ts">
import { Briefcase, Heart, Wine } from 'lucide-vue-next'
import { events, steps } from '~/data/site'

const icons = { heart: Heart, wine: Wine, briefcase: Briefcase } as const
</script>

<template>
  <section id="experience" class="experience section" aria-labelledby="experience-title">
    <div class="container">
      <header class="experience__head">
        <span v-reveal class="eyebrow">Prestations</span>
        <h2 id="experience-title" v-reveal="100" class="display title-lg">
          Chaque événement<br>mérite sa propre bande-son
        </h2>
      </header>

      <div class="cards">
        <article
          v-for="(event, i) in events"
          :key="event.title"
          v-reveal="i * 120"
          class="card"
        >
          <component :is="icons[event.icon as keyof typeof icons]" class="card__icon" :size="26" :stroke-width="1" aria-hidden="true" />
          <span class="card__num">0{{ i + 1 }}</span>
          <h3 class="display card__title">{{ event.title }}</h3>
          <p>{{ event.text }}</p>
        </article>
      </div>

      <div class="process">
        <div class="process__intro">
          <span v-reveal class="eyebrow">Déroulé</span>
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
  background:
    radial-gradient(ellipse 60% 50% at 85% 0%, rgba(201, 162, 122, 0.08), transparent 70%),
    var(--bg-2);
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-soft);
  border: 1px solid var(--line-soft);
}

.card {
  position: relative;
  padding: clamp(32px, 4vw, 52px) clamp(26px, 3vw, 40px);
  background: var(--bg-2);
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: background 0.6s var(--ease);
}

.card:hover {
  background: var(--surface);
}

.card__icon {
  color: var(--gold);
}

.card__num {
  position: absolute;
  top: 28px;
  right: 32px;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.1rem;
  color: rgba(201, 162, 122, 0.55);
}

.card__title {
  font-size: 2rem;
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
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: var(--cream);
}

.process__step p {
  margin: 0;
  color: var(--muted);
}

@media (max-width: 900px) {
  .cards {
    grid-template-columns: 1fr;
  }

  .process {
    grid-template-columns: 1fr;
  }

  .process__intro {
    position: static;
  }
}
</style>
