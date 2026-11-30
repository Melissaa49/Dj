<script setup lang="ts">
import { mixes, site } from '~/data/site'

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
        <a v-reveal="250" :href="site.mixcloud" target="_blank" rel="noopener" class="mixes__more">
          Écouter les DJ sets sur Mixcloud
        </a>
      </header>

      <div class="mixes__list">
        <div v-for="(mix, i) in mixes" :key="mix.title" v-reveal="i * 120">
          <a :href="mix.url" target="_blank" rel="noopener noreferrer" class="release"><span><span class="eyebrow">{{ mix.subtitle }}</span><strong>{{ mix.title }}</strong></span><span>{{ mix.url === site.appleMusic ? "Apple Music" : "YouTube · profil artiste" }} <UiArrowIcon /></span></a>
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
</style>
