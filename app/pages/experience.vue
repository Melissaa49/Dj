<script setup lang="ts">
import { publicExperiences, experienceCategories, type ExperienceCategory } from '~/data/experiences'
import { ArrowUpRight } from 'lucide-vue-next'
useSeoMeta({title:'Expériences — Journal événementiel',description:'Retrouvez les événements, collaborations et reportages musicaux de NINO ARANGIO.'})
const category=ref<ExperienceCategory|'all'>('all')
const filters=[{id:'all' as const,label:'Tous'},...Object.entries(experienceCategories).map(([id,label])=>({id:id as ExperienceCategory,label}))]
const featured=computed(()=>category.value==='all'?publicExperiences.find(e=>e.featured&&e.status==='reportage'):undefined)
const visible=computed(()=>publicExperiences.filter(e=>(category.value==='all'||e.category===category.value)&&e.slug!==featured.value?.slug))
</script>
<template>
<div class="journal-page">
  <header class="container journal-intro"><span class="eyebrow journal-label">Expériences</span><h1 class="display">Des moments uniques,<br>des souvenirs en musique.</h1><p class="lead">Découvrez les lieux, les rencontres et les ambiances qui rythment mon parcours musical.</p></header>
  <section class="container journal-content" aria-label="Journal des événements">
    <nav class="filters" aria-label="Filtrer les expériences"><button v-for="filter in filters" :key="filter.id" type="button" :aria-pressed="category===filter.id" @click="category=filter.id">{{filter.label}}</button></nav>
    <article v-if="featured" class="featured">
      <NuxtLink :to="'/experience/'+featured.slug" class="featured-media"><UiPhoto :src="featured.cover" :alt="featured.coverAlt" sizes="(max-width:760px) 100vw, 60vw" :widths="[480,800,1200]"/><span v-if="featured.illustrative" class="credit">Visuel d’illustration</span></NuxtLink>
      <div class="featured-text"><span class="eyebrow">À la une · {{experienceCategories[featured.category]}}</span><h2 class="display title-lg">{{featured.title}}</h2><p class="meta">{{featured.dateLabel}} · {{featured.city}}</p><p>{{featured.excerpt}}</p><NuxtLink :to="'/experience/'+featured.slug" class="story-link">Découvrir cette expérience <ArrowUpRight :size="17"/></NuxtLink></div>
    </article>
    <div v-if="visible.length" class="stories"><JournalExperienceCard v-for="item in visible" :key="item.slug" :item="item"/></div>
    <p v-else-if="!featured" class="empty">Aucune expérience publiée dans cette catégorie pour le moment.</p>
  </section>
  <HomeCtaSection/>
</div>
</template>
<style scoped>
.journal-intro{padding-top:112px;padding-bottom:24px;display:grid;gap:12px}.journal-label{font-family:var(--font-display);font-size:clamp(1.65rem,3vw,2.45rem);text-transform:none;letter-spacing:.025em}.journal-intro h1{font-size:clamp(1.4rem,2.8vw,2.1rem)}.journal-intro .lead{margin:0}.journal-content{padding-bottom:48px}.filters{display:flex;flex-wrap:wrap;gap:8px 18px;border-block:1px solid var(--line);padding:8px 0;margin-bottom:24px}.filters button{min-height:44px;background:transparent;border:0;border-bottom:1px solid transparent;color:var(--muted);padding:4px 0;font-size:.83rem;text-align:left}.filters button[aria-pressed=true]{color:var(--gold);border-bottom-color:var(--gold)}.featured{display:grid;grid-template-columns:1.55fr 1fr;gap:28px;align-items:center;margin-bottom:32px}.featured-media{position:relative;display:block;aspect-ratio:16/10;overflow:hidden}.featured-media :deep(img){width:100%;height:100%;object-fit:cover;filter:grayscale(1) sepia(.12) brightness(.85)}.credit{position:absolute;bottom:0;right:0;background:#000b;padding:4px 8px;font-size:.65rem}.featured-text{display:grid;gap:10px}.featured-text p{margin:0;color:var(--muted)}.meta{font-size:.8rem}.story-link{display:inline-flex;align-items:center;gap:8px;color:var(--gold);min-height:44px;font-size:.9rem}.stories{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.empty{padding:20px 0;color:var(--muted)}@media(max-width:1000px){.stories{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:760px){.journal-intro{padding-top:94px;padding-bottom:18px}.featured{grid-template-columns:1fr;gap:14px;margin-bottom:24px}.filters{gap:4px 12px}.stories{grid-template-columns:1fr}.journal-content{padding-bottom:30px}}
</style>