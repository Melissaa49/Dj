<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { experienceCategories, type Experience } from '~/data/experiences'
defineProps<{ item: Experience }>()
</script>
<template>
  <article class="story">
    <NuxtLink :to="'/experience/'+item.slug" class="story__image" :aria-label="'Découvrir '+item.title">
      <UiPhoto :src="item.cover" :alt="item.coverAlt" sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" :widths="[480,800,1200]" />
      <span v-if="item.illustrative" class="story__credit">Visuel d’illustration</span>
    </NuxtLink>
    <div class="story__body">
      <div class="story__meta"><span>{{ experienceCategories[item.category] }}</span><span v-if="item.status==='archive'">Archive de programmation</span></div>
      <h3 class="display"><NuxtLink :to="'/experience/'+item.slug">{{ item.title }}</NuxtLink></h3>
      <p class="story__date">{{ item.dateLabel }} · {{ item.city }}</p>
      <p class="story__excerpt">{{ item.excerpt }}</p>
      <NuxtLink :to="'/experience/'+item.slug" class="story__link">Découvrir <ArrowUpRight :size="16" /></NuxtLink>
    </div>
  </article>
</template>
<style scoped>
.story{min-width:0;display:flex;flex-direction:column;border-bottom:1px solid rgba(219,184,126,.3)}
.story__image{position:relative;display:block;aspect-ratio:16/10;overflow:hidden;background:#171717}
.story__image :deep(img){width:100%;height:100%;object-fit:cover;filter:grayscale(1) sepia(.12) brightness(.85);transition:transform .5s}
.story__image:hover :deep(img){transform:scale(1.035)}
.story__credit{position:absolute;bottom:0;right:0;font-size:.62rem;background:#000b;color:#fff;padding:3px 7px}
.story__body{display:flex;flex-direction:column;align-items:flex-start;gap:7px;flex:1;padding:13px 0}
.story__meta{display:flex;flex-wrap:wrap;gap:4px 10px;color:var(--gold);font-size:.7rem;line-height:1.45}
.story h3{font-size:1.16rem;line-height:1.3}
.story__date{font-size:.8rem;color:var(--muted);margin:0}
.story__excerpt{color:var(--muted);font-size:1rem;line-height:1.55;margin:0}
.story__link{display:inline-flex;align-items:center;gap:8px;color:var(--gold);font-size:.85rem;min-height:44px;margin-top:auto}
</style>