<script setup lang="ts">
import { faq } from '~/data/site'

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      })
    }
  ]
})
</script>

<template>
  <section id="faq" class="faq section theme-light" aria-labelledby="faq-title">
    <div class="faq__inner container">
      <header class="faq__head">
        <span v-reveal class="eyebrow">Questions fréquentes</span>
        <h2 id="faq-title" v-reveal="100" class="display title-lg">Tout ce que<br>vous vous demandez</h2>
      </header>

      <div class="faq__list">
        <details v-for="(item, i) in faq" :key="item.q" v-reveal="i * 80" class="faq__item">
          <summary>
            <span>{{ item.q }}</span>
            <span class="faq__plus" aria-hidden="true" />
          </summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
  gap: clamp(24px, 4vw, 48px);
}

.faq__head {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq__item {
  border-top: 1px solid var(--line-soft);
}

.faq__item:last-child {
  border-bottom: 1px solid var(--line-soft);
}

.faq__item summary {
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  padding: 16px 0;
  cursor: pointer;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-style: italic;
  color: var(--cream);
  transition: color 0.3s;
}

.faq__item summary::-webkit-details-marker {
  display: none;
}

.faq__item summary:hover {
  color: var(--gold-light);
}

.faq__plus {
  position: relative;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.faq__plus::before,
.faq__plus::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  background: var(--gold);
  transition: transform 0.4s var(--ease);
}

.faq__plus::after {
  transform: rotate(90deg);
}

.faq__item[open] .faq__plus::after {
  transform: rotate(0deg);
}

.faq__item p {
  font-size: 1.08rem;
  margin: 0;
  padding: 0 24px 16px 0;
  color: var(--muted);
}

@media (max-width: 900px) {
  .faq__inner {
    grid-template-columns: 1fr;
  }

  .faq__item summary {
    font-size: 1.05rem;
  }
}
</style>
