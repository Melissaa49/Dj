<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const services = ['Bar · Restaurant · Club', 'Événements professionnels', 'Événements privés']

// Vidéo de fond : jog de la CDJ qui tourne, foule coupée, étalonnée N&B chaud et assombrie
const media = {
  desktop: { video: '/videos/hero-nino.mp4', poster: '/images/hero-nino-poster.jpg' },
  mobile: { video: '/videos/hero-nino-mobile.mp4', poster: '/images/hero-nino-mobile-poster.jpg' }
}

const videoEl = ref<HTMLVideoElement | null>(null)
let mqMobile: MediaQueryList | null = null
let mqMotion: MediaQueryList | null = null

function applyMedia() {
  const v = videoEl.value
  if (!v || !mqMobile || !mqMotion) return
  const target = mqMobile.matches ? media.mobile : media.desktop
  if (!v.src.endsWith(target.video)) {
    v.poster = target.poster
    v.src = target.video
    v.load()
  }
  if (mqMotion.matches) v.pause()
  else v.play().catch(() => {})
}

onMounted(() => {
  mqMobile = window.matchMedia('(max-width: 720px)')
  mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  mqMobile.addEventListener('change', applyMedia)
  mqMotion.addEventListener('change', applyMedia)
  applyMedia()
})

onBeforeUnmount(() => {
  mqMobile?.removeEventListener('change', applyMedia)
  mqMotion?.removeEventListener('change', applyMedia)
})
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__media" aria-hidden="true">
      <video
        ref="videoEl"
        class="hero__video"
        :poster="media.desktop.poster"
        muted
        loop
        playsinline
        autoplay
        preload="metadata"
      />
      <div class="hero__veil" />
      <div class="hero__sheen" />
    </div>

    <!-- Sillon doré qui tourne lentement -->
    <svg class="hero__ring" viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <linearGradient id="heroRingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#dbb87e" stop-opacity="0" />
          <stop offset="0.45" stop-color="#dbb87e" stop-opacity="0.85" />
          <stop offset="1" stop-color="#dbb87e" stop-opacity="0.05" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="300" r="290" fill="none" stroke="url(#heroRingGrad)" stroke-width="1.2" />
      <circle cx="300" cy="300" r="262" fill="none" stroke="#dbb87e" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="2 10" />
    </svg>

    <div class="hero__content container">
      <h1 id="hero-title" class="display title-xl hero__title">
        <span class="hero__line">NINO ARANGIO</span>
      </h1>

      <p class="hero__tagline">
        <span>DJ &amp; Producteur</span>
        <span class="hero__dot" aria-hidden="true" />
        <span>House · Afro · Techno</span>
      </p>

      <div class="hero__services">
        <span class="eyebrow">Pour vos</span>
        <ul>
          <li v-for="(s, i) in services" :key="s" :style="{ '--i': i }">
            <span class="hero__services-line" aria-hidden="true" />
            {{ s }}
          </li>
        </ul>
      </div>

      <div class="hero__ctas">
        <NuxtLink to="/reserver" class="btn">
          Réserver votre date
          <UiArrowIcon />
        </NuxtLink>
        <a href="#mixes" class="hero__listen">
          <span class="hero__play" aria-hidden="true">
            <svg width="8" height="10" viewBox="0 0 8 10"><path d="M0 0l8 5-8 5z" fill="currentColor" /></svg>
          </span>
          Écouter un mix
        </a>
      </div>
    </div>

    <a href="#presentation" class="hero__scroll" aria-label="Découvrir la suite">
      <span />
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
  isolation: isolate;
  background: var(--bg);
}

/* ── Média ─────────────────────────────── */

.hero__media {
  position: absolute;
  inset: 0;
  z-index: -2;
  overflow: hidden;
}

.hero__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 70% 50%;
  transform-origin: 62% 50%;
  animation: hero-zoom 28s ease-in-out infinite alternate;
}

@keyframes hero-zoom {
  from { transform: scale(1); }
  to { transform: scale(1.06); }
}

/* Voile : très sombre côté texte, plus léger côté platine */
.hero__veil {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(0, 0, 0, 0.94) 0%, rgba(0, 0, 0, 0.82) 32%, rgba(0, 0, 0, 0.35) 62%, rgba(0, 0, 0, 0.2) 100%),
    linear-gradient(0deg, var(--bg) 0%, rgba(0, 0, 0, 0) 30%),
    linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 22%);
}

/* Reflet doré qui glisse lentement */
.hero__sheen {
  position: absolute;
  inset: -20%;
  background: linear-gradient(115deg, transparent 42%, rgba(219, 184, 126, 0.07) 50%, transparent 58%);
  mix-blend-mode: screen;
  animation: hero-sheen 14s ease-in-out infinite;
}

@keyframes hero-sheen {
  0%, 100% { translate: -30% 0; }
  50% { translate: 30% 0; }
}

/* ── Sillon ───────────────────────────── */

.hero__ring {
  position: absolute;
  left: -22vw;
  top: 50%;
  width: min(62vw, 900px);
  height: auto;
  translate: 0 -50%;
  z-index: -1;
  pointer-events: none;
  animation: hero-spin 60s linear infinite;
}

@keyframes hero-spin {
  to { rotate: 360deg; }
}

/* ── Contenu ──────────────────────────── */

.hero__content {
  padding-top: 120px;
  padding-bottom: 120px;
}

.hero__title {
  display: flex;
  flex-direction: column;
  font-weight: 400;
  letter-spacing: 0.045em;
  overflow-wrap: normal;
  text-shadow: 0 2px 30px rgba(0, 0, 0, 0.5);
}

.hero__line {
  display: block;
  opacity: 0;
  transform: translateY(40px);
  animation: line-in 1.2s var(--ease) forwards;
}

@keyframes line-in {
  to {
    opacity: 1;
    transform: none;
  }
}

.hero__tagline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5em 1em;
  margin: 24px 0 0;
  font-family: var(--font-ui);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cream);
  opacity: 0;
  animation: line-in 1.2s var(--ease) 0.3s forwards;
}

.hero__tagline span {
  white-space: nowrap;
}

.hero__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--gold);
}

.hero__services {
  margin-top: 40px;
  opacity: 0;
  animation: line-in 1.2s var(--ease) 0.5s forwards;
}

.hero__services ul {
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.hero__services li {
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--font-display);
  font-size: clamp(1rem, 1.35vw, 1.2rem);
  font-weight: 400;
  letter-spacing: 0.06em;
  line-height: 1.4;
  color: var(--cream);
  opacity: 0;
  animation: line-in 1.2s var(--ease) forwards;
  animation-delay: calc(0.6s + var(--i) * 0.12s);
}

.hero__services-line {
  width: 28px;
  height: 1px;
  flex-shrink: 0;
  background: var(--gold);
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 28px;
  margin-top: 44px;
  opacity: 0;
  animation: line-in 1.2s var(--ease) 1s forwards;
}

.hero__listen {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  font-family: var(--font-ui);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--cream);
  transition: color 0.4s var(--ease);
}

.hero__play {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding-left: 2px;
  border: 1px solid var(--line);
  border-radius: 50%;
  transition: border-color 0.4s var(--ease), background 0.4s var(--ease);
}

.hero__listen:hover {
  color: var(--gold);
}

.hero__listen:hover .hero__play {
  border-color: var(--gold);
  background: rgba(219, 184, 126, 0.12);
}

/* ── Indicateur de scroll ─────────────── */

.hero__scroll {
  position: absolute;
  left: 50%;
  bottom: 32px;
  transform: translateX(-50%);
  width: 44px;
  height: 64px;
  display: flex;
  justify-content: center;
}

.hero__scroll span {
  width: 1px;
  height: 100%;
  background: linear-gradient(var(--gold), transparent);
  animation: scroll-line 2.4s var(--ease) infinite;
  transform-origin: top;
}

@keyframes scroll-line {
  0% { transform: scaleY(0); }
  50% { transform: scaleY(1); }
  100% { transform: scaleY(1); opacity: 0; }
}

/* ── Mobile ───────────────────────────── */

@media (max-width: 720px) {
  .hero {
    align-items: flex-start;
  }

  /* La platine occupe le bas de l'écran, le texte reste sur fond quasi noir */
  .hero__media {
    top: 36%;
    -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 30%);
    mask-image: linear-gradient(180deg, transparent 0%, #000 30%);
  }

  .hero__video {
    object-position: 50% 30%;
    transform-origin: 50% 40%;
  }

  .hero__veil {
    background: linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.55) 28%, rgba(0, 0, 0, 0.5) 70%, rgba(0, 0, 0, 0.85) 100%);
  }

  .hero__ring {
    left: -55vw;
    top: 30%;
    width: 120vw;
  }

  .hero__title {
    font-size: clamp(1.65rem, 7.1vw, 3rem);
  }

  .hero__tagline {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    letter-spacing: 0.12em;
  }

  .hero__dot {
    display: none;
  }

  .hero__services {
    margin-top: 32px;
  }

  .hero__ctas {
    flex-direction: column;
    align-items: stretch;
    margin-top: 36px;
  }

  .hero__ctas .btn {
    justify-content: space-between;
  }

  .hero__content {
    padding-bottom: 130px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__video,
  .hero__sheen,
  .hero__ring {
    animation: none;
  }
}
</style>
