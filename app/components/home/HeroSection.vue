<script setup lang="ts">
import { photos } from '~/data/site'

const content = useContent()
const localePath = useLocalePath()
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <UiPhoto
      :src="photos.hero"
      :alt="content.photoAlts.hero"
      class="hero__bg"
      loading="eager"
      fetchpriority="high"
    />
    <div class="hero__veil" aria-hidden="true" />

    <svg class="hero__arc" viewBox="0 0 400 800" fill="none" aria-hidden="true">
      <path d="M0 40 C 260 120, 330 520, 0 760" stroke="currentColor" stroke-width="1" />
    </svg>

    <div class="hero__content container">
      <h1 id="hero-title" class="display title-xl hero__title">
        <span class="hero__line">NINO ARANGIO</span>
      </h1>
      <p class="hero__tagline">{{ content.tagline }}</p>
      <NuxtLink :to="localePath('/reserver')" class="btn hero__cta">
        {{ $t('hero.cta') }}
        <UiArrowIcon />
      </NuxtLink>
    </div>

    <a href="#presentation" class="hero__scroll" :aria-label="$t('hero.scroll')">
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
}

.hero__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 60% center;
  filter: var(--photo-filter);
  z-index: -2;
  animation: hero-zoom 14s var(--ease) forwards;
}

@keyframes hero-zoom {
  from {
    transform: scale(1.08);
  }
  to {
    transform: scale(1);
  }
}

.hero__veil {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(90deg, rgba(15, 15, 15, 0.94) 0%, rgba(26, 26, 26, 0.66) 45%, rgba(42, 42, 42, 0.18) 100%),
    linear-gradient(0deg, var(--bg) 0%, rgba(14, 11, 9, 0) 30%);
}

.hero__arc {
  position: absolute;
  left: 0;
  top: 50%;
  height: 78%;
  transform: translateY(-50%);
  color: var(--gold);
  opacity: 0.55;
  z-index: -1;
}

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
}

.hero__line {
  display: block;
  opacity: 0;
  transform: translateY(40px);
  animation: line-in 1.2s var(--ease) forwards;
}

.hero__line:nth-child(2) {
  animation-delay: 0.15s;
}

.hero__line:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes line-in {
  to {
    opacity: 1;
    transform: none;
  }
}

.hero__tagline {
  margin: 28px 0 44px;
  max-width: 34ch;
  font-size: 0.78rem;
  font-weight: 400;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cream);
  opacity: 0;
  animation: line-in 1.2s var(--ease) 0.5s forwards;
}

.hero__cta {
  opacity: 0;
  animation: line-in 1.2s var(--ease) 0.7s forwards;
}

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
  0% {
    transform: scaleY(0);
  }
  50% {
    transform: scaleY(1);
  }
  100% {
    transform: scaleY(1);
    opacity: 0;
  }
}

@media (max-width: 720px) {
  .hero {
    align-items: flex-end;
  }

  .hero__bg {
    object-position: 70% center;
  }

  .hero__veil {
    background:
      linear-gradient(0deg, var(--bg) 0%, rgba(15, 15, 15, 0.75) 45%, rgba(15, 15, 15, 0.25) 100%);
  }

  .hero__title { font-size: clamp(1.65rem, 7.1vw, 3rem); }

  .hero__tagline {
    letter-spacing: 0.12em;
  }

  .hero__content {
    padding-bottom: 110px;
  }
}
</style>
