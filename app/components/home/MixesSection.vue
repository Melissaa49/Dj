<script setup lang="ts">
import { mixes, site } from '~/data/site'

const filenames = ['renaissance-extended.mp3', 'again-extended-mix.mp3', 'your-love-extended.mp3', 'read-your-mind.mp3']
const config = useRuntimeConfig()
const available = computed(() => String(config.public.artistAudioFiles || '').split(',').map(s => s.trim()))
const active = ref<HTMLAudioElement | null>(null)
function onPlay(event: Event) {
  const player = event.target as HTMLAudioElement
  if (active.value && active.value !== player) active.value.pause()
  active.value = player
}
</script>

<template>
  <section id="mixes" class="mixes section" aria-labelledby="mixes-title">
    <div class="mixes__inner container">
      <header class="mixes__head">
        <span v-reveal class="eyebrow">Mixes</span>
        <div class="mixes__title-wrap">
          <h2 id="mixes-title" v-reveal="100" class="display title-lg">Productions<br>&amp; DJ sets</h2>
          <span class="mixes__slash" aria-hidden="true" />
        </div>
        <p v-reveal="200" class="lead">
          Découvrez ses sorties house de 2025 et retrouvez ses sélections de DJ sur Mixcloud.
        </p>
        <p class="lead">Écoutez les extraits disponibles directement ici.</p>
      </header>

      <div class="mixes__list">
        <div v-for="(mix, i) in mixes" :key="mix.title" v-reveal="i * 120">
          <div class="release">
  <span><span class="eyebrow">{{ mix.subtitle }}</span><strong>{{ mix.title }}</strong></span>
  <audio v-if="available.includes(filenames[i] || '')" :src="'/audio/' + filenames[i]" controls preload="none" :aria-label="'Écouter ' + mix.title" @play="onPlay" />
  <span v-else class="release-status">Audio à venir</span>
</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mixes__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr);
  gap: clamp(40px, 6vw, 96px);
  align-items: center;
}

.mixes__head {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.mixes__head .lead {
  margin: 0;
}

.mixes__title-wrap {
  position: relative;
  display: flex;
  align-items: center;
  gap: 40px;
}

.mixes__slash {
  width: 1px;
  height: 110px;
  background: var(--gold);
  transform: rotate(28deg);
  flex-shrink: 0;
}

.mixes__more {
  align-self: flex-start;
  font-size: 0.7rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--gold);
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
  transition: color 0.3s, border-color 0.3s;
}

.mixes__more:hover {
  color: var(--gold-light);
  border-color: var(--gold);
}

.mixes__list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

@media (max-width: 960px) {
  .mixes__inner {
    grid-template-columns: 1fr;
  }
}
.release { display:flex; align-items:center; justify-content:space-between; gap:16px; border-bottom:1px solid var(--line); padding:22px 0; }
.release strong { display:block; font-size:1.35rem; font-weight:400; }
.release > span:last-child { display:flex; align-items:center; gap:8px; font-size:.8rem; color:var(--muted); }
.release:hover { color:var(--gold); }
@media(max-width:480px){.release{align-items:flex-start;flex-direction:column;}}
.release audio { width: min(100%, 320px); height: 40px; }
.release-status { color: var(--muted); font-size: .8rem; }
@media(max-width:720px){.release{flex-direction:column;align-items:flex-start}.release audio{width:100%}}
</style>
