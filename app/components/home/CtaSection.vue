<template>
  <section class="cta" aria-labelledby="cta-title">
    <NuxtImg
      src="/images/crowd.webp"
      alt=""
      class="cta__bg"
      sizes="xs:100vw sm:100vw md:100vw lg:100vw xl:100vw xxl:100vw"
      loading="lazy"
    />
    <div class="cta__veil" aria-hidden="true" />
    <svg class="cta__arc" viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <path d="M400 10 C 180 40, 40 180, 10 400" stroke="currentColor" stroke-width="1" />
    </svg>

    <div class="cta__content container">
      <span v-reveal class="eyebrow">Disponibilités &amp; réservations</span>
      <h2 id="cta-title" v-reveal="100" class="display title-lg">
        Créons ensemble un événement<br>à votre image
      </h2>
      <NuxtLink v-reveal="200" to="/contact" class="btn btn--solid">
        Me contacter / Réserver
        <UiArrowIcon />
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding-block: clamp(110px, 14vw, 190px);
  text-align: center;
}

.cta__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}

.cta__veil {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(ellipse 70% 80% at 50% 50%, rgba(13, 11, 9, 0.55), rgba(13, 11, 9, 0.88)),
    linear-gradient(180deg, var(--bg) 0%, transparent 25%, transparent 75%, var(--bg) 100%);
}

.cta__arc {
  position: absolute;
  right: 0;
  bottom: 0;
  width: min(36vw, 420px);
  color: var(--gold);
  opacity: 0.5;
  z-index: -1;
}

.cta__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
}
</style>
