<script setup lang="ts">
import { ArrowLeft, ArrowUpRight } from 'lucide-vue-next'
import { publicExperiences, experienceCategories } from '~/data/experiences'
const route=useRoute()
const item=computed(()=>publicExperiences.find(e=>e.slug===route.params.slug))
if(!item.value) throw createError({statusCode:404,statusMessage:'Expérience introuvable'})
const videoOpen=ref(false)
watch(()=>route.params.slug,()=>{videoOpen.value=false})
const related=computed(()=>publicExperiences.filter(e=>e.slug!==item.value?.slug).slice(0,2))
useSeoMeta({title:()=>item.value?.seoTitle||item.value?.title,description:()=>item.value?.seoDescription||item.value?.excerpt,ogTitle:()=>item.value?.title,ogDescription:()=>item.value?.excerpt,ogImage:()=>item.value?.cover,ogType:'article'})
</script>
<template>
<div v-if="item" class="article-page">
  <header class="article-hero"><div class="article-hero__media"><img v-if="item.youtubeId" :src="item.cover" :alt="item.coverAlt" fetchpriority="high"/><UiPhoto v-else :src="item.cover" :alt="item.coverAlt" sizes="100vw" :widths="[480,800,1200,1600]" loading="eager" fetchpriority="high"/></div><div class="container article-intro">
    <NuxtLink to="/experience" class="back"><ArrowLeft :size="17"/> Toutes les expériences</NuxtLink>
    <span class="eyebrow">{{ experienceCategories[item.category] }} <template v-if="item.status==='archive'"> · Archive de programmation</template></span>
    <h1 class="display">{{ item.title }}</h1>
    <p class="meta">{{ item.dateLabel }} · {{ item.city }}</p>
    <p class="lead">{{ item.excerpt }}</p>
  </div><span class="hero-credit">{{item.illustrative?"Visuel d’illustration":"Miniature de la vidéo originale"}}</span></header>
  <div class="container">
    <dl class="event-facts"><div><dt>Date</dt><dd>{{item.dateLabel}}</dd></div><div><dt>Lieu</dt><dd>{{item.venue || item.city}}</dd></div><div><dt>Format</dt><dd>{{item.format || experienceCategories[item.category]}}</dd></div><div v-if="item.schedule"><dt>Horaires</dt><dd>{{item.schedule}}</dd></div></dl>
    <div class="article-body">
      <div v-if="item.status==='archive'" class="archive-note">Archive de programmation : la présence annoncée du DJ est documentée. Le récit de la prestation et ses images authentiques restent à confirmer.</div>
      <h2 class="display title-md">{{ item.status==='archive'?'La programmation':'Retour sur cette expérience' }}</h2>
      <p v-for="paragraph in item.paragraphs" :key="paragraph">{{ paragraph }}</p>
      <section v-if="item.context" class="context"><span class="eyebrow">Le contexte</span><h2 class="display title-md">{{item.contextTitle}}</h2><p>{{item.context}}</p></section>
      <section v-if="item.youtubeId" class="live"><span class="eyebrow">La vidéo originale</span><h2 class="display title-md">Revivez le live KOLLAB</h2><div class="live-frame"><iframe v-if="videoOpen" :src="'https://www.youtube-nocookie.com/embed/'+item.youtubeId+'?autoplay=1'" title="KOLLAB — live original" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen/><button v-else type="button" class="live-play" @click="videoOpen=true"><img :src="item.cover" :alt="item.coverAlt" loading="lazy"/><span>▶ &nbsp; Regarder le live</span></button></div><p class="media-note">La lecture intégrée charge YouTube après votre clic.</p></section>
      <section v-if="item.moodImages?.length" class="context"><span class="eyebrow">Univers visuel</span><h2 class="display title-md">L’esprit de l’événement</h2><div class="gallery"><figure v-for="photo in item.moodImages" :key="photo.src"><UiPhoto :src="photo.src" :alt="photo.alt" sizes="(max-width:700px) 50vw, 400px" :widths="[480,800]" loading="lazy"/><figcaption>Visuel d’illustration</figcaption></figure></div><p class="media-note">Ces photographies évoquent le thème de la programmation ; elles ne sont pas des images du reportage.</p></section>
      <div v-if="item.sources?.length" class="source-list"><h2 class="display title-md">Sources & liens officiels</h2><a v-for="source in item.sources" :key="source.url" :href="source.url" target="_blank" rel="noopener noreferrer" class="back">{{source.label}} <ArrowUpRight :size="14"/></a></div>
      <a v-else-if="item.source" :href="item.source" target="_blank" rel="noopener noreferrer" class="back">{{ item.sourceLabel || 'En savoir plus' }} <ArrowUpRight :size="16"/></a>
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

.article-hero{position:relative;isolation:isolate;min-height:clamp(340px,53svh,560px);display:flex;align-items:flex-end;overflow:hidden;background:#0b0a09}
.article-hero__media{position:absolute;inset:0;z-index:-2}
.article-hero__media :deep(picture){display:block;width:100%;height:100%}
.article-hero__media :deep(img){width:100%;height:100%;object-fit:cover;object-position:center;filter:grayscale(1) sepia(.12) brightness(.83)}
.article-hero::after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#000e,#0007 65%,#0002),linear-gradient(0deg,#0b0a09,transparent 55%)}
.article-intro{padding-bottom:36px}
.hero-credit{position:absolute;right:12px;bottom:8px;color:#ccc;font-size:.65rem}
.event-facts{margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:18px;padding:22px 0;border-bottom:1px solid rgba(219,184,126,.25)}
.event-facts dt{color:#dbb87e;font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;margin-bottom:5px}
.event-facts dd{margin:0;font-size:.95rem;color:var(--cream)}
.article-body{gap:20px;line-height:1.75}
.archive-note{font-size:.85rem;border-left:2px solid #dbb87e;padding:8px 14px;background:#19150f;color:#c9c0b3}
.context,.live,.source-list{display:grid;gap:12px;padding-top:12px}
.article-body h2{color:var(--cream)}
.gallery figcaption,.media-note{font-size:.72rem;color:var(--muted)}
.live-frame{aspect-ratio:16/9;background:#080808;overflow:hidden}
.live-frame iframe,.live-play{width:100%;height:100%;border:0}
.live-play{position:relative;padding:0;cursor:pointer;background:#000;display:grid;place-items:center}
.live-play img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.65}
.live-play span{position:relative;background:#000d;color:#dbb87e;border:1px solid #dbb87e;padding:12px 20px;font-size:.9rem}
.source-list{border-top:1px solid rgba(219,184,126,.2)}
.source-list .back{min-height:32px}
@media(max-width:700px){.article-hero{min-height:340px}.article-hero::after{background:linear-gradient(0deg,#0b0a09,#000a 45%,#0003)}.article-intro{padding-bottom:26px}.event-facts{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.event-facts dd{font-size:.85rem}.gallery{gap:8px}.article-body{gap:16px}}
</style>