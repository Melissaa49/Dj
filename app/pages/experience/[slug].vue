<script setup lang="ts">
import { ArrowLeft, ArrowUpRight } from 'lucide-vue-next'
import { experienceCategories } from '~/data/experiences'
const {data:studio}=await useStudioContent()
const publicExperiences=computed(()=>[...(studio.value?.stories||[])].sort((a,b)=>b.date.localeCompare(a.date)))
const route=useRoute()
const item=computed(()=>publicExperiences.value.find(e=>e.slug===route.params.slug))
if(!item.value) throw createError({statusCode:404,statusMessage:'Expérience introuvable'})
const related=computed(()=>publicExperiences.value.filter(e=>e.slug!==item.value?.slug).slice(0,2))
useSeoMeta({title:()=>item.value?.seoTitle||item.value?.title,description:()=>item.value?.seoDescription||item.value?.excerpt,ogTitle:()=>item.value?.title,ogDescription:()=>item.value?.excerpt,ogImage:()=>item.value?.cover,ogType:'article'})
</script>
<template>
<div v-if="item" class="article-page">
  <div class="container article-intro">
    <NuxtLink to="/experience" class="back"><ArrowLeft :size="17"/> Toutes les expériences</NuxtLink>
    <span class="eyebrow">{{ experienceCategories[item.category] }} <template v-if="item.status==='archive'"> · Archive de programmation</template></span>
    <h1 class="display">{{ item.title }}</h1>
    <p class="meta">{{ item.dateLabel }} · {{ item.city }}</p>
    <p class="lead">{{ item.excerpt }}</p>
  </div>
  <div class="container">
    <figure class="cover"><UiPhoto :src="item.cover" :alt="item.coverAlt" sizes="100vw" :widths="[480,800,1200]"/><figcaption v-if="item.illustrative">Visuel d’illustration — ne représente pas nécessairement cet événement.</figcaption></figure>
    <div class="article-body">
      <h2 class="display title-md">{{ item.status==='archive'?'La programmation':'Retour sur cette expérience' }}</h2>
      <p v-for="paragraph in item.paragraphs" :key="paragraph">{{ paragraph }}</p>
      <a v-if="item.source" :href="item.source" target="_blank" rel="noopener noreferrer" class="back">{{ item.sourceLabel || 'En savoir plus' }} <ArrowUpRight :size="16"/></a>
      <section v-if="item.gallery.length" class="gallery-section"><h2 class="display title-md">En images</h2><div class="gallery"><figure v-for="photo in item.gallery" :key="photo.src"><UiPhoto :src="photo.src" :alt="photo.alt" sizes="(max-width:700px) 100vw, 50vw" :widths="[480,800]"/></figure></div></section>
      <section v-if="item.videos.length"><h2 class="display title-md">En vidéo</h2><video v-for="video in item.videos" :key="video.src" :src="video.src" :aria-label="video.title" controls playsinline preload="none"/></section>
      <section v-if="item.audio"><h2 class="display title-md">Écouter le set</h2><audio :src="item.audio" controls preload="none"/></section>
      <NuxtLink :to="{path:'/reserver',query:item.category==='artistique'?{}:{prestation:item.category}}" class="btn">Organiser votre événement <UiArrowIcon/></NuxtLink>
    </div>
    <section v-if="related.length" class="related"><h2 class="display title-md">À découvrir également</h2><div class="related-grid"><JournalExperienceCard v-for="story in related" :key="story.slug" :item="story"/></div></section>
  </div>
  <HomeCtaSection/>
</div>
</template>
<style scoped>
.article-intro{padding-top:112px;padding-bottom:22px;display:grid;gap:10px}
.back{display:inline-flex;align-items:center;gap:8px;color:var(--gold);font-size:.88rem;min-height:40px;width:fit-content}
.article-intro h1{font-size:clamp(1.9rem,4vw,3.3rem);max-width:22ch}
.meta,.lead{margin:0}.meta{color:var(--muted);font-size:.85rem}
.cover{margin:0}.cover :deep(img){width:100%;aspect-ratio:2.2/1;object-fit:cover;filter:grayscale(1) sepia(.1) brightness(.86)}
.cover figcaption{font-size:.75rem;color:var(--muted);padding:5px 0}
.article-body{max-width:760px;margin:32px auto;display:grid;gap:16px;font-size:1.08rem;color:var(--muted)}
.article-body p{margin:0}.article-body .btn{justify-self:start;max-width:100%;text-align:center}
.article-body video,.article-body audio{width:100%;max-width:100%}
.gallery,.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.gallery figure{margin:0}.gallery :deep(img){width:100%;aspect-ratio:4/3;object-fit:cover}
.related{padding-block:24px 40px;border-top:1px solid var(--line)}.related h2{margin-bottom:18px}
@media(max-width:700px){.article-intro{padding-top:90px;padding-bottom:14px}.cover :deep(img){aspect-ratio:16/10}.article-body{margin:22px auto;font-size:1rem}.related-grid{grid-template-columns:1fr}}
</style>