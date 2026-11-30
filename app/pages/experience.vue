<script setup lang="ts">
import { references as referencesData } from '~/data/site'

const { t, locale, locales } = useI18n()
const content = useContent()

useSeoMeta({
  title: () => t('pages.experience.title'),
  description: () => t('pages.experience.description')
})

const formatDate = (date: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date
  const lang = locales.value.find(l => l.code === locale.value)?.language ?? 'fr-FR'
  return new Date(`${date}T12:00:00`).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' })
}

const references = computed(() => referencesData.map((item, i) => ({
  ...item,
  dateLabel: formatDate(item.date),
  type: content.value.references[i]?.type ?? '',
  text: content.value.references[i]?.text ?? '',
  sourceLabel: content.value.references[i]?.link ?? ''
})))
</script>

<template>
  <div>
    <UiPageHero :eyebrow="t('pages.experience.eyebrow')" :title="t('pages.experience.heroTitle')" :intro="t('pages.experience.intro')" />
    <section class="section theme-light references" aria-labelledby="references-title">
      <div class="container">
        <header class="references__head">
          <span class="eyebrow">{{ t('pages.experience.refsEyebrow') }}</span>
          <h2 id="references-title" class="display title-lg">{{ t('pages.experience.refsTitle1') }}<br>{{ t('pages.experience.refsTitle2') }}</h2>
          <p class="lead">{{ t('pages.experience.refsLead') }}</p>
        </header>
        <div class="references__grid">
          <article v-for="item in references" :key="item.title" class="reference">
            <div class="reference__media">
              <UiPhoto :src="'https://images.unsplash.com/' + item.image" alt="" loading="lazy" fetchpriority="low" sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 350px" :widths="[320, 480, 720]" />
              <span class="reference__credit">{{ t('pages.experience.credit') }}</span>
            </div>
            <div class="reference__body">
              <span class="reference__meta"><time :datetime="item.date">{{ item.dateLabel }}</time> · {{ item.place }}</span>
              <h3 class="display title-md">{{ item.title }}</h3>
              <p class="reference__type">{{ item.type }}</p>
              <p class="reference__text">{{ item.text }}</p>
              <a :href="item.source" target="_blank" rel="noopener noreferrer" class="reference__link">{{ item.sourceLabel }} <span class="sr-only"> : {{ item.title }} ({{ t('a11y.newTab') }})</span><UiArrowIcon /></a>
            </div>
          </article>
        </div>
      </div>
    </section>
    <HomeExperienceSection />
    <HomeCtaSection />
  </div>
</template>

<style scoped>
.references__head { display:grid; gap:18px; margin-bottom:clamp(32px,5vw,64px); }
.references__head .lead { margin:0; }
.references__grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:clamp(20px,3vw,40px); }
.reference { min-width:0; display:flex; flex-direction:column; border-bottom:1px solid var(--line); }
.reference__media { position:relative; aspect-ratio:4/3; overflow:hidden; background:var(--sand); }
.reference__media :deep(img) { width:100%; height:100%; object-fit:cover; filter:grayscale(1); }
.reference__credit { position:absolute; bottom:0; right:0; background:#151515; color:#fff; padding:4px 8px; font-size:.65rem; }
.reference__body { display:flex; flex-direction:column; align-items:flex-start; gap:12px; padding:24px 0; flex:1; }
.reference__meta { font-size:.8rem; color:var(--muted); }
.reference__type { font-size:.8rem; font-weight:500; color:var(--text); margin:0; }
.reference__text { color:var(--muted); margin:0; }
.reference__link { display:inline-flex; align-items:center; gap:12px; margin-top:auto; padding:10px 0; text-decoration:underline; text-underline-offset:4px; font-size:.85rem; color:var(--text); }
@media(max-width:1000px){.references__grid{grid-template-columns:repeat(2,minmax(0,1fr));}}
@media(max-width:700px){.references__grid{grid-template-columns:minmax(0,1fr);}}
</style>
