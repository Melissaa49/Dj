<script setup lang="ts">
import { mixes, site } from '~/data/site'

// Un seul mix à la fois : on coupe le précédent quand un autre démarre.
let currentAudio: HTMLAudioElement | null = null
const onPlay = (audio: HTMLAudioElement) => {
  if (currentAudio && currentAudio !== audio) currentAudio.pause()
  currentAudio = audio
}
</script>

<template>
  <section id="mixes" class="mixes section" aria-labelledby="mixes-title">
    <div class="mixes__inner container">
      <header class="mixes__head">
        <span v-reveal class="eyebrow">Mixes</span>
        <div class="mixes__title-wrap">
          <h2 id="mixes-title" v-reveal="100" class="display title-lg">Sélections<br>Signature</h2>
          <span class="mixes__slash" aria-hidden="true" />
        </div>
        <p v-reveal="200" class="lead">
          Un avant-goût de l'univers musical : deep house solaire pour le cocktail, grooves élégants pour le dîner,
          et une piste qui s'embrase jusqu'au bout de la nuit.
        </p>
        <a v-reveal="250" :href="site.soundcloud" target="_blank" rel="noopener" class="mixes__more">
          Tous les mixes sur SoundCloud
        </a>
      </header>

      <div class="mixes__list">
        <div v-for="(mix, i) in mixes" :key="mix.title" v-reveal="i * 120">
          <HomeMixPlayer v-bind="mix" :artist="site.name" @play="onPlay" />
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
</style>
